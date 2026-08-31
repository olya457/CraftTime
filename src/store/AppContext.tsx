import React, { createContext, useContext, useMemo, useState } from 'react';
import { createDefaultShoppingLists } from '../data/craftData';
import { InventoryItem, ShoppingList, TimerHistoryItem } from '../types';

type ShoppingListDraftItem = {
  name: string;
  quantity: string;
};

type AppContextValue = {
  shoppingLists: ShoppingList[];
  inventoryItems: InventoryItem[];
  timerHistory: TimerHistoryItem[];
  updateShoppingItem: (listId: string, itemId: string) => void;
  addShoppingList: (title: string, items: ShoppingListDraftItem[]) => void;
  deleteShoppingList: (listId: string) => void;
  addInventoryItem: (item: Omit<InventoryItem, 'id' | 'remainingQuantity'>) => void;
  deleteInventoryItem: (id: string) => void;
  useInventoryItem: (id: string, usedQuantity: number) => boolean;
  updateTimerHistory: (id: string, minutes: number, date?: string) => void;
  addTimerEntry: (minutes: number, date?: string) => void;
  deleteTimerEntry: (id: string) => void;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [shoppingLists, setShoppingLists] = useState<ShoppingList[]>(() =>
    createDefaultShoppingLists(),
  );
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [timerHistory, setTimerHistory] = useState<TimerHistoryItem[]>([]);

  const value = useMemo<AppContextValue>(() => ({
    shoppingLists,
    inventoryItems,
    timerHistory,
    updateShoppingItem: (listId, itemId) => {
      setShoppingLists(current =>
        current.map(list =>
          list.id === listId
            ? {
                ...list,
                items: list.items.map(item =>
                  item.id === itemId ? { ...item, checked: !item.checked } : item,
                ),
              }
            : list,
        ),
      );
    },
    addShoppingList: (title, items) => {
      const filteredItems = items.filter(item => item.name.trim() && item.quantity.trim());
      const defaultShoppingLists = createDefaultShoppingLists();
      if (!filteredItems.length) {
        return;
      }

      setShoppingLists(current => [
        ...current,
        {
          id: `custom-${Date.now()}`,
          title: title.trim() || 'New List',
          image: defaultShoppingLists[(current.length + 1) % defaultShoppingLists.length].image,
          items: filteredItems.map((item, index) => ({
            id: `${Date.now()}-${index}`,
            name: item.name.trim(),
            quantity: item.quantity.trim(),
            checked: false,
          })),
        },
      ]);
    },
    deleteShoppingList: listId => {
      setShoppingLists(current => current.filter(list => list.id !== listId));
    },
    addInventoryItem: item => {
      setInventoryItems(current => [
        ...current,
        {
          ...item,
          id: `inventory-${Date.now()}`,
          remainingQuantity: item.initialQuantity,
        },
      ]);
    },
    deleteInventoryItem: id => {
      setInventoryItems(current => current.filter(item => item.id !== id));
    },
    useInventoryItem: (id, usedQuantity) => {
      let updated = false;
      setInventoryItems(current =>
        current.map(item => {
          if (item.id !== id) {
            return item;
          }

          if (Number.isNaN(usedQuantity) || usedQuantity < 0 || usedQuantity > item.remainingQuantity) {
            return item;
          }

          updated = true;
          return {
            ...item,
            remainingQuantity: Number((item.remainingQuantity - usedQuantity).toFixed(4)),
          };
        }),
      );
      return updated;
    },
    updateTimerHistory: (id, minutes, date) => {
      setTimerHistory(current =>
        current.map(item => (item.id === id ? { ...item, minutes, date: date ?? item.date } : item)),
      );
    },
    addTimerEntry: (minutes, date) => {
      const today = date ?? new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date());

      setTimerHistory(current => {
        const existing = current.find(item => item.date === today);
        if (existing) {
          return current.map(item =>
            item.date === today ? { ...item, minutes: item.minutes + minutes } : item,
          );
        }

        return [...current, { id: `day-${Date.now()}`, date: today, minutes }];
      });
    },
    deleteTimerEntry: id => {
      setTimerHistory(current => current.filter(item => item.id !== id));
    },
  }), [inventoryItems, shoppingLists, timerHistory]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider');
  }

  return context;
}
