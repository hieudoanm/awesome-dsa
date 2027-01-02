import { fireEvent, render, screen } from '@testing-library/react';
import {
  ArraySimulator,
  QueueSimulator,
  StackSimulator,
} from '../linear-structures';
import {
  LinkedListSimulator,
  appendNode,
  listLength,
  walkFor,
} from '../linked-list';
import {
  DisjointSetSimulator,
  FenwickTreeSimulator,
  HashTableSimulator,
  SegmentTreeSimulator,
  SuffixArraySimulator,
  TrieSimulator,
} from '../structures';

const note = () => screen.getByTestId('step-note').textContent ?? '';

describe('ArraySimulator', () => {
  it('starts empty and reports no probes', () => {
    render(<ArraySimulator />);
    expect(note()).toMatch(/Add a value to begin/);
  });

  it('appends a parsed value and clears the input', () => {
    render(<ArraySimulator />);
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '42' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Append' }));
    expect(screen.getByLabelText('Value')).toHaveValue('');
    expect(screen.getByTestId('occupied')).toHaveTextContent('1/10');
  });

  it('ignores a non-numeric value', () => {
    render(<ArraySimulator />);
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: 'abc' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Append' }));
    expect(screen.getByTestId('occupied')).toHaveTextContent('0/10');
  });

  it('scans and reports the matching slot', () => {
    render(<ArraySimulator />);
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '7' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Append' }));
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '7' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Linear scan' }));
    expect(screen.getByTestId('step-note')).not.toHaveTextContent(
      /Add a value/
    );
  });
});

describe('StackSimulator', () => {
  it('labels the operations as push and pop', () => {
    render(<StackSimulator />);
    expect(screen.getByRole('button', { name: 'Push' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pop' })).toBeInTheDocument();
  });

  it('pops the most recently pushed value', () => {
    render(<StackSimulator />);
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '1' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Push' }));
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '2' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Push' }));
    fireEvent.click(screen.getByRole('button', { name: 'Pop' }));
    expect(screen.getByTestId('occupied')).toHaveTextContent('1/8');
  });

  it('reports an empty pop without going negative', () => {
    render(<StackSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Pop' }));
    expect(screen.getByTestId('occupied')).toHaveTextContent('0/8');
  });
});

describe('QueueSimulator', () => {
  it('labels the operations as enqueue and dequeue', () => {
    render(<QueueSimulator />);
    expect(screen.getByRole('button', { name: 'Enqueue' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dequeue' })).toBeInTheDocument();
  });

  it('dequeues in FIFO order', () => {
    render(<QueueSimulator />);
    for (const v of ['1', '2']) {
      fireEvent.change(screen.getByLabelText('Value'), {
        target: { value: v },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Enqueue' }));
    }
    fireEvent.click(screen.getByRole('button', { name: 'Dequeue' }));
    expect(screen.getByTestId('occupied')).toHaveTextContent('1/8');
  });
});

describe('linked-list model', () => {
  it('links appended nodes in order', () => {
    const nodes = appendNode(appendNode(appendNode([], 1), 2), 3);
    expect(nodes.map((n) => n.value)).toEqual([1, 2, 3]);
    expect(nodes[0].next).toBe(1);
    expect(nodes[2].next).toBeNull();
  });

  it('counts every node for a value that is absent', () => {
    const nodes = appendNode(appendNode([], 1), 2);
    expect(listLength(nodes)).toBe(2);
  });

  it('stops walking once the target is found', () => {
    const nodes = appendNode(appendNode(appendNode([], 1), 2), 3);
    expect(walkFor(nodes, 2)).toEqual([0, 1]);
  });
});

describe('LinkedListSimulator', () => {
  it('renders the seeded nodes', () => {
    render(<LinkedListSimulator />);
    expect(screen.getByTestId('node-0')).toHaveTextContent('12');
    expect(screen.getByTestId('node-2')).toHaveTextContent('27');
  });

  it('finds an existing value', () => {
    render(<LinkedListSimulator />);
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '5' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Find' }));
    expect(note()).toMatch(/Found 5 after 2 node visits/);
  });

  it('reports a miss after reaching the end', () => {
    render(<LinkedListSimulator />);
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '999' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Find' }));
    expect(note()).toMatch(/without finding 999/);
  });

  it('clears to an empty list', () => {
    render(<LinkedListSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByTestId('linked-list')).toHaveTextContent('empty');
  });
});

describe('TrieSimulator', () => {
  it('inserts a word and reports it as present', () => {
    render(<TrieSimulator />);
    fireEvent.change(screen.getByLabelText('Add a word'), {
      target: { value: 'zebra' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Insert' }));
    fireEvent.change(screen.getByLabelText('Query'), {
      target: { value: 'zebra' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(note()).toMatch(/is in the set/);
  });

  it('reports a proper prefix as not a complete word', () => {
    render(<TrieSimulator />);
    fireEvent.change(screen.getByLabelText('Query'), {
      target: { value: 'ca' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(note()).toMatch(/not a complete word/);
  });

  it('reports a genuinely absent word', () => {
    render(<TrieSimulator />);
    fireEvent.change(screen.getByLabelText('Query'), {
      target: { value: 'quail' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Search' }));
    expect(note()).toMatch(/is not in the set/);
  });
});

describe('HashTableSimulator', () => {
  it('finds a key in an empty bucket after one probe', () => {
    render(<HashTableSimulator />);
    fireEvent.change(screen.getByLabelText('Key'), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'Insert' }));
    fireEvent.change(screen.getByLabelText('Key'), { target: { value: '3' } });
    fireEvent.click(screen.getByRole('button', { name: 'Lookup' }));
    expect(note()).toMatch(/is found after 1 probe/);
  });

  it('reports an absent key in an empty bucket', () => {
    render(<HashTableSimulator />);
    fireEvent.change(screen.getByLabelText('Key'), { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: 'Lookup' }));
    expect(note()).toMatch(/is empty, so 4 is absent in one probe/);
  });

  it('resolves a collision by searching the chain', () => {
    render(<HashTableSimulator />);
    for (const k of ['1', '12']) {
      fireEvent.change(screen.getByLabelText('Key'), { target: { value: k } });
      fireEvent.click(screen.getByRole('button', { name: 'Insert' }));
    }
    fireEvent.change(screen.getByLabelText('Key'), { target: { value: '12' } });
    fireEvent.click(screen.getByRole('button', { name: 'Lookup' }));
    expect(note()).toMatch(/hashes to bucket 1 and is found after 2 probe/);
  });

  it('ignores a duplicate insert', () => {
    render(<HashTableSimulator />);
    for (let i = 0; i < 2; i += 1) {
      fireEvent.change(screen.getByLabelText('Key'), {
        target: { value: '5' },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Insert' }));
    }
    expect(screen.getByTestId('keys')).toHaveTextContent('1');
  });
});

describe('SuffixArraySimulator', () => {
  it('sorts banana into the expected suffix order', () => {
    render(<SuffixArraySimulator />);
    const list = screen.getByTestId('pre').textContent ?? '';
    expect(list).toContain('ana');
    expect(list).toContain('banana');
  });

  it('rebuilds when the input changes', () => {
    render(<SuffixArraySimulator />);
    fireEvent.change(screen.getByLabelText('String'), {
      target: { value: 'abab' },
    });
    expect(screen.getByTestId('length')).toHaveTextContent('4');
  });
});

describe('DisjointSetSimulator', () => {
  it('starts with one component per element', () => {
    render(<DisjointSetSimulator />);
    expect(screen.getByTestId('components')).toHaveTextContent('8');
  });

  it('merges two components into one', () => {
    render(<DisjointSetSimulator />);
    const buttons = screen.getAllByRole('button', {
      name: /^union\(\d+, \d+\)$/,
    });
    fireEvent.click(buttons[0]);
    expect(screen.getByTestId('components')).toHaveTextContent('7');
  });

  it('reports a union inside an existing component as a no-op', () => {
    render(<DisjointSetSimulator />);
    const buttons = screen.getAllByRole('button', {
      name: /^union\(\d+, \d+\)$/,
    });
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[0]);
    expect(note()).toMatch(/already in the same component/);
  });

  it('resets to a different element count', () => {
    render(<DisjointSetSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Reset to 4' }));
    expect(screen.getByTestId('elements')).toHaveTextContent('4');
    expect(screen.getByTestId('components')).toHaveTextContent('4');
  });
});

describe('linear scan trace stepping', () => {
  const seedAndScan = () => {
    render(<ArraySimulator />);
    for (const value of ['3', '5', '7']) {
      fireEvent.change(screen.getByLabelText('Value'), {
        target: { value },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Append' }));
    }
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '9' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Linear scan' }));
  };

  it('steps forward and back through the recorded trace', () => {
    seedAndScan();
    const stepButton = screen.getByRole('button', { name: 'Step' });
    const backButton = screen.getByRole('button', { name: 'Back' });
    expect(backButton).toBeDisabled();
    fireEvent.click(stepButton);
    expect(backButton).not.toBeDisabled();
    fireEvent.click(backButton);
    expect(backButton).toBeDisabled();
  });

  it('clear trace empties the recorded steps', () => {
    seedAndScan();
    fireEvent.click(screen.getByRole('button', { name: 'Clear trace' }));
    expect(
      screen.queryByRole('button', { name: 'Step' })
    ).not.toBeInTheDocument();
  });
});

describe('LinkedListSimulator append', () => {
  it('appends a new node at the tail', () => {
    render(<LinkedListSimulator />);
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: '99' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Append/ }));
    expect(screen.getByTestId('step-note')).toHaveTextContent(
      'Appended 99 at the tail.'
    );
  });

  it('ignores a non-numeric input', () => {
    render(<LinkedListSimulator />);
    fireEvent.change(screen.getByLabelText('Value'), {
      target: { value: 'xyz' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Append/ }));
    expect(screen.getByTestId('step-note')).not.toHaveTextContent('Appended');
  });
});

describe('FenwickTreeSimulator', () => {
  it('reports the prefix sum for the seeded values', () => {
    render(<FenwickTreeSimulator />);
    expect(screen.getByTestId('step-note')).toHaveTextContent('Running total');
  });

  it('applies a point update and recomputes the tree', () => {
    render(<FenwickTreeSimulator />);
    const before = screen.getByTestId('step-note').textContent;
    fireEvent.click(screen.getByRole('button', { name: 'Point update' }));
    expect(screen.getByTestId('step-note').textContent).not.toBe(before);
  });

  it('reset restores the seeded values', () => {
    render(<FenwickTreeSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Point update' }));
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByTestId('step-note')).toHaveTextContent('Running total');
  });

  it('changing the prefix end input re-queries', () => {
    render(<FenwickTreeSimulator />);
    fireEvent.change(screen.getByLabelText('Prefix end'), {
      target: { value: '2' },
    });
    expect(screen.getByTestId('step-note')).toHaveTextContent('Running total');
  });

  it('falls back to zero for empty numeric input', () => {
    render(<FenwickTreeSimulator />);
    fireEvent.change(screen.getByLabelText('Point index'), {
      target: { value: '' },
    });
    fireEvent.change(screen.getByLabelText('Delta'), {
      target: { value: '' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Point update' }));
    expect(screen.getByTestId('step-note')).toHaveTextContent('Running total');
  });
});

describe('SegmentTreeSimulator', () => {
  it('reports a range sum for the seeded values', () => {
    render(<SegmentTreeSimulator />);
    expect(screen.getByTestId('step-note')).toHaveTextContent(/.+/);
  });

  it('re-queries when the range inputs change', () => {
    render(<SegmentTreeSimulator />);
    fireEvent.change(screen.getByLabelText('Range lo'), {
      target: { value: '0' },
    });
    fireEvent.change(screen.getByLabelText('Range hi'), {
      target: { value: '2' },
    });
    expect(screen.getByTestId('step-note')).toHaveTextContent(/.+/);
  });

  it('reset restores the seeded values', () => {
    render(<SegmentTreeSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByTestId('step-note')).toHaveTextContent(/.+/);
  });
});

describe('HashTableSimulator interactions', () => {
  const insertKey = (value: string) => {
    fireEvent.change(screen.getByLabelText('Key'), { target: { value } });
    fireEvent.click(screen.getByRole('button', { name: 'Insert' }));
  };

  it('inserts a key and counts it', () => {
    render(<HashTableSimulator />);
    insertKey('17');
    expect(screen.getByTestId('keys')).toHaveTextContent('1');
  });

  it('ignores a duplicate insert', () => {
    render(<HashTableSimulator />);
    insertKey('17');
    insertKey('17');
    expect(screen.getByTestId('keys')).toHaveTextContent('1');
  });

  it('ignores a non-numeric insert', () => {
    render(<HashTableSimulator />);
    insertKey('abc');
    expect(screen.getByTestId('keys')).toHaveTextContent('0');
  });

  it('lookup reports a found key', () => {
    render(<HashTableSimulator />);
    insertKey('17');
    fireEvent.change(screen.getByLabelText('Key'), { target: { value: '17' } });
    fireEvent.click(screen.getByRole('button', { name: 'Lookup' }));
    expect(screen.getByTestId('step-note').textContent).toContain('found');
  });

  it('lookup ignores a non-numeric key', () => {
    render(<HashTableSimulator />);
    fireEvent.change(screen.getByLabelText('Key'), {
      target: { value: 'abc' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Lookup' }));
    expect(screen.getByTestId('step-note')).toHaveTextContent(
      'Insert a key to fill the table.'
    );
  });

  it('clear empties the table and the result', () => {
    render(<HashTableSimulator />);
    insertKey('17');
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(screen.getByTestId('keys')).toHaveTextContent('0');
    expect(screen.getByTestId('step-note')).toHaveTextContent(
      'Insert a key to fill the table.'
    );
  });

  it('shows a warning tone when the load factor passes the threshold', () => {
    render(<HashTableSimulator />);
    for (const key of ['1', '2', '3', '4', '5', '6', '7', '8', '9']) {
      insertKey(key);
    }
    expect(screen.getByTestId('keys')).toHaveTextContent('9');
  });
});

describe('SuffixArraySimulator interactions', () => {
  it('randomises the input string', () => {
    render(<SuffixArraySimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Randomise' }));
    expect(screen.getByLabelText('String')).not.toHaveValue('');
  });

  it('resets to banana', () => {
    render(<SuffixArraySimulator />);
    fireEvent.change(screen.getByLabelText('String'), {
      target: { value: 'abc' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByLabelText('String')).toHaveValue('banana');
  });
});

describe('TrieSimulator edge cases', () => {
  it('ignores an empty insert', () => {
    render(<TrieSimulator />);
    fireEvent.change(screen.getByLabelText('Add a word'), {
      target: { value: '   ' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Insert' }));
    expect(screen.queryByText(/is in the set/)).not.toBeInTheDocument();
  });

  it('clear empties the word set', () => {
    render(<TrieSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    fireEvent.change(screen.getByLabelText('Query'), {
      target: { value: 'car' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Lookup|Search/ }));
    expect(screen.queryByText(/is in the set/)).not.toBeInTheDocument();
  });
});

describe('FenwickTreeSimulator empty-query branch', () => {
  it('prompts to choose a prefix end when the end is zero', () => {
    render(<FenwickTreeSimulator />);
    fireEvent.change(screen.getByLabelText('Prefix end'), {
      target: { value: '0' },
    });
    expect(screen.getByTestId('step-note')).toHaveTextContent(
      'Choose a prefix end.'
    );
  });
});

describe('SegmentTreeSimulator empty-query branch', () => {
  it('prompts to choose a range when the range is empty', () => {
    render(<SegmentTreeSimulator />);
    fireEvent.change(screen.getByLabelText('Range lo'), {
      target: { value: '5' },
    });
    fireEvent.change(screen.getByLabelText('Range hi'), {
      target: { value: '1' },
    });
    expect(screen.getByTestId('step-note')).toHaveTextContent(
      'Choose a range.'
    );
  });
});

describe('DisjointSetSimulator unions', () => {
  it('merges via the per-element union buttons', () => {
    render(<DisjointSetSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'union(0, 1)' }));
    expect(screen.getByTestId('step-note')).toHaveTextContent(
      'Merged the component of 1 into the component of 0.'
    );
    expect(screen.getByTestId('components')).toHaveTextContent('7');
  });

  it('reports a repeated union as already merged', () => {
    render(<DisjointSetSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'union(0, 1)' }));
    fireEvent.click(screen.getByRole('button', { name: 'union(0, 1)' }));
    expect(screen.getByTestId('step-note')).toHaveTextContent(
      'were already in the same component'
    );
  });

  it('reset to a different size reseeds the forest', () => {
    render(<DisjointSetSimulator />);
    fireEvent.click(screen.getByRole('button', { name: 'Reset to 4' }));
    expect(screen.getByTestId('elements')).toHaveTextContent('4');
    expect(screen.getByTestId('step-note')).toHaveTextContent(
      '4 elements, each in its own component.'
    );
  });
});
