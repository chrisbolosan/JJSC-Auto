/* 
Jorge Ruiz
Citation: 
AI-Generated Code

Tool/Source:
Claude

Date:
11/11/2026

Prompt:
use the 'api/shipping' call to fetch data from supabase and diplay it in a table in typescript

Code/Resource Usage:
to figure out the layout of how my html structure should look like when it comes to calling the db and showing it in a table
*/

'use client';
import { useState, useEffect } from 'react';
import { Tables } from '@/server/types/database.types';
import { fixDecimal } from '@/lib/format';

type Bracket = Tables<'shipping_brackets'>;

export default function ShippingPage() {
  const [brackets, setBrackets] = useState<Bracket[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({
    min_weight: '',
    max_weight: '',
    shipping_charge: '',
  });

  const emptyRowBracket = {
    min_weight: '',
    max_weight: '',
    shipping_charge: '',
  };
  const [newRowBracket, setNewRowBracket] = useState(emptyRowBracket);
  const [isAdd, setIsAdd] = useState(false);

  // Load data from Supabase when the component mounts
  //https://react.dev/reference/react/useEffect#fetching-data-with-effects
  useEffect(() => {
    fetch('/api/shipping').then((res) =>
      res.json().then((data: Bracket[]) => setBrackets(data ?? [])),
    );
  }, []);

  // Populate form with current row values
  const startEdit = (bracket: Bracket) => {
    setEditingId(bracket.id);
    setEditForm({
      min_weight: String(bracket.min_weight ?? ''),
      max_weight: String(bracket.max_weight ?? ''),
      shipping_charge: String(bracket.shipping_charge ?? ''),
    });
  };

  // Save edits by sending a request back to API
  const saveEdit = async (id: number) => {
    const updatedToNumber = {
      min_weight: Number(editForm.min_weight),
      max_weight:
        editForm.max_weight.trim() === '' ? null : Number(editForm.max_weight),
      shipping_charge: Number(editForm.shipping_charge),
    };
    try {
      const res = await fetch(`/api/shipping`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          id,
          ...updatedToNumber,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to update on the backend');
      }

      // Update local state upon successful API response
      // Pass back to brackets as a number
      setBrackets(
        brackets.map((bracket) =>
          bracket.id === id ? { ...bracket, ...updatedToNumber } : bracket,
        ),
      );
      setEditingId(null);
    } catch (error) {
      console.error('Error saving bracket:', error);
      alert('Failed to save changes.');
    }
  };

  const addRow = async () => {
    if (
      newRowBracket.min_weight.trim() === '' ||
      newRowBracket.shipping_charge.trim() === ''
    ) {
      alert('Enter a proper minimum weight and a shipping charge');
      return;
    }
    const isNewBracket = {
      min_weight: Number(newRowBracket.min_weight),
      max_weight:
        newRowBracket.max_weight.trim() === ''
          ? null
          : Number(newRowBracket.max_weight),
      shipping_charge: Number(newRowBracket.shipping_charge),
    };
    setIsAdd(true);
    try {
      const results = await fetch('/api/shipping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isNewBracket),
      });

      const data = await results.json();
      if (!results.ok) {
        throw new Error(data.message ?? 'API issue backend backet addition');
      }
      setBrackets((bracketList) => [...bracketList, data.data]);
      setNewRowBracket(emptyRowBracket);
    } catch (error) {
      console.error('Issue adding new bracket', error);
      alert('Failure adding bracket');
    } finally {
      setIsAdd(false);
    }
  };

  return (
    <section>
      <div className="page text-metal">
        <h2>Weight Brackets</h2>

        <table className="table-auto w-full bg-white border border-line">
          <thead className="bg-metal text-white">
            <tr>
              <th className="border border-line px-4 py-2">Min Weight</th>
              <th className="border border-line px-4 py-2">Max Weight</th>
              <th className="border border-line px-4 py-2">Shipping Charge</th>
              <th className="border border-line px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {brackets.map((bracket) => {
              const isEditing = editingId === bracket.id;

              return (
                <tr key={bracket.id} className="hover:bg-surface">
                  <td className="border border-line px-4 py-2">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={editForm.min_weight}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            min_weight: e.target.value,
                          })
                        }
                      />
                    ) : (
                      bracket.min_weight
                    )}
                  </td>

                  {/* Max Weight Column */}
                  <td className="border border-line px-4 py-2">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={editForm.max_weight}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            max_weight: e.target.value,
                          })
                        }
                      />
                    ) : (
                      (bracket.max_weight ?? 'max capacity no limit')
                    )}
                  </td>

                  {/* Shipping Charge Column */}
                  <td className="border border-line px-4 py-2">
                    {isEditing ? (
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        value={editForm.shipping_charge}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            shipping_charge: e.target.value,
                          })
                        }
                      />
                    ) : (
                      fixDecimal(bracket.shipping_charge)
                    )}
                  </td>

                  {/* Action Buttons */}
                  <td className="border border-line px-4 py-2">
                    {isEditing ? (
                      <>
                        <button
                          className="px-4"
                          onClick={() => saveEdit(bracket.id)}
                        >
                          Save
                        </button>
                        <button onClick={() => setEditingId(null)}>
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button onClick={() => startEdit(bracket)}>Edit</button>
                    )}
                  </td>
                </tr>
              );
            })}

            <tr className="bg-surface">
              <td className="border border-line px-4 py-2">
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Minimum"
                  aria-label="New brack min weight"
                  value={newRowBracket.min_weight}
                  onChange={(e) =>
                    setNewRowBracket({
                      ...newRowBracket,
                      min_weight: e.target.value,
                    })
                  }
                />
              </td>
              <td className="border border-line px-4 py-2">
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Max"
                  value={newRowBracket.max_weight}
                  onChange={(e) =>
                    setNewRowBracket({
                      ...newRowBracket,
                      max_weight: e.target.value,
                    })
                  }
                  aria-label="New brack max weight"
                />
              </td>
              <td className="border border-line px-4 py-2">
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Charge"
                  value={newRowBracket.shipping_charge}
                  aria-label="New bracket charge"
                  onChange={(e) =>
                    setNewRowBracket({
                      ...newRowBracket,
                      shipping_charge: e.target.value,
                    })
                  }
                />
              </td>
              <td className="border border-line px-4 py-2">
                <button
                  onClick={addRow}
                  disabled={isAdd}
                  className="btn-primary"
                >
                  {isAdd ? 'Adding...' : 'Add'}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
