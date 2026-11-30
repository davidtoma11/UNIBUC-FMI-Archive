#include <map>
#include <cmath>
#include <memory>
#include <vector>
#include <cassert>
#include <numeric>
#include <climits>
#include <iostream>

struct FibonacciNode {
    bool marked;
    int value, index, degree;
    FibonacciNode* parent, *child, *prev, *next;

    FibonacciNode(int value, int index)
        : value(value), index(index), degree(0), marked(false),
          parent(nullptr), child(nullptr), prev(this), next(this) {}
};

class FibonacciHeap {
    FibonacciNode* minimum;
    int heap_size;
    std::vector<int> heap_elements;

    void link(FibonacciNode* y, FibonacciNode* x) {
        y->prev->next = y->next;
        y->next->prev = y->prev;
        y->parent = x;

        if (!x->child) {
            x->child = y;
            y->prev = y->next = y;
        } else {
            y->prev = x->child;
            y->next = x->child->next;
            x->child->next->prev = y;
            x->child->next = y;
        }
        x->degree++;
        y->marked = false;
    }

    void consolidate() {
        int max_degree = std::ceil(std::log2(heap_size)) + 1;
        std::vector<FibonacciNode*> degree_table(max_degree, nullptr);

        std::vector<FibonacciNode*> roots;
        FibonacciNode* current = minimum;
        if (current) {
            do {
                roots.push_back(current);
                current = current->next;
            } while (current != minimum);
        }

        for (FibonacciNode* node : roots) {
            FibonacciNode* x = node;
            int d = x->degree;
            while (degree_table[d]) {
                FibonacciNode* y = degree_table[d];
                if (y->value < x->value) std::swap(x, y);
                link(y, x);
                degree_table[d] = nullptr;
                d++;
            }
            degree_table[d] = x;
        }

        minimum = nullptr;
        for (FibonacciNode* node : degree_table) {
            if (node) {
                if (!minimum || node->value < minimum->value) {
                    minimum = node;
                }
            }
        }
    }

    void cut(FibonacciNode* x, FibonacciNode* y) {
        if (x->next == x) {
            y->child = nullptr;
        } else {
            x->prev->next = x->next;
            x->next->prev = x->prev;
            if (y->child == x) y->child = x->next;
        }

        y->degree--;

        x->prev = x->next = x;
        x->parent = nullptr;
        x->marked = false;

        minimum->prev->next = x;
        x->next = minimum;
        x->prev = minimum->prev;
        minimum->prev = x;

        if (x->value < minimum->value) minimum = x;
    }

    void cascading_cut(FibonacciNode* y) {
        FibonacciNode* z = y->parent;
        if (z) {
            if (!y->marked) {
                y->marked = true;
            } else {
                cut(y, z);
                cascading_cut(z);
            }
        }
    }

public:
    FibonacciHeap() : minimum(nullptr), heap_size(0) {}

    FibonacciNode* insert(int value, int index) {
        heap_elements.push_back(index);
        FibonacciNode* node = new FibonacciNode(value, index);
        if (!minimum) {
            minimum = node;
        } else {
            minimum->prev->next = node;
            node->next = minimum;
            node->prev = minimum->prev;
            minimum->prev = node;
            if (value < minimum->value) minimum = node;
        }
        heap_size++;
        return node;
    }

    int size() {
        return heap_size;
    }

    int extract_min() {
        if (!minimum) return INT_MAX;

        FibonacciNode* z = minimum;
        if (z->child) {
            FibonacciNode* child = z->child;
            do {
                FibonacciNode* next_child = child->next;
                child->parent = nullptr;
                minimum->prev->next = child;
                child->next = minimum;
                child->prev = minimum->prev;
                minimum->prev = child;
                child = next_child;
            } while (child != z->child);
        }

        z->prev->next = z->next;
        z->next->prev = z->prev;
        if (z == z->next) {
            minimum = nullptr;
        } else {
            minimum = z->next;
            consolidate();
        }
        heap_size--;
        int min_value = z->value;
        delete z;
        return min_value;
    }

    void decrease_key(FibonacciNode* x, int delta) {
        x->value -= delta;
        FibonacciNode* y = x->parent;
        if (y && x->value < y->value) {
            cut(x, y);
            cascading_cut(y);
        }
        if (x->value < minimum->value) minimum = x;
    }

    void merge(int idx, std::map<int, std::pair<FibonacciNode*, int>>& current_nodes,
               FibonacciHeap& other) {
        if (!other.minimum) return;
        if (!minimum) {
            minimum = other.minimum;
            heap_size = other.heap_size;
        } else {
            FibonacciNode* left = minimum->prev;
            FibonacciNode* other_left = other.minimum->prev;

            minimum->prev = other_left;
            other_left->next = minimum;

            left->next = other.minimum;
            other.minimum->prev = left;

            if (other.minimum->value < minimum->value) minimum = other.minimum;
            heap_size += other.heap_size;
        }
        other.minimum = nullptr;
        other.heap_size = 0;

        for (auto& id : other.heap_elements) {
            heap_elements.push_back(id);
            current_nodes[id].second = idx;
        }
        other.heap_elements.clear();
    }
};

std::vector<FibonacciHeap> heaps;
std::map<int, std::pair<FibonacciNode*, int>> node_mapping;

int addition_counter;
std::vector<int> permutation;

void initialize(int N) {
    permutation.resize(N);
    heaps.resize(N);
    iota(permutation.begin(), permutation.end(), 0);
    addition_counter = -1;
}

void add(int i, int value) {
    i = permutation[i];
    FibonacciNode* node = heaps[i].insert(value, ++addition_counter);
    node_mapping[addition_counter] = {node, i};
}

int get_min(int i) {
    i = permutation[i];
    return heaps[i].extract_min();
}

void decrease_key(int i, int value) {
    auto it = node_mapping.find(i);
    if (it != node_mapping.end()) {
        heaps[it->second.second].decrease_key(it->second.first, value);
    }
}

void merge_sets(int i, int j) {
    if (heaps[permutation[j]].size() > heaps[permutation[i]].size()) {
        heaps[permutation[j]].merge(permutation[j], node_mapping, heaps[permutation[i]]);
        std::swap(permutation[i], permutation[j]);
    } else {
        heaps[permutation[i]].merge(permutation[i], node_mapping, heaps[permutation[j]]);
    }
}

int main() {
    std::ios_base::sync_with_stdio(false);
    std::cin.tie(0);

    int N, _, operation, i, j, value;

    std::cin >> N >> _;

    initialize(N);

    do {
        std::cin >> operation >> i;
        switch(operation) {
        case 1:
            std::cin >> value;
            add(i, value);
            break;
        case 2:
            std::cout << get_min(i) << '\n';
            break;
        case 3:
            std::cin >> value;
            decrease_key(i, value);
            break;
        case 4:
            std::cin >> j;
            merge_sets(i, j);
            break;
        }
    } while (_ -= 1);

    return 0;
}
