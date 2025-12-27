import React, { createContext, useReducer, useCallback } from 'react';

export const CartContext = createContext();

const initialState = {
  items: [],
  restaurant: null,
  subtotal: 0,
  deliveryCharge: 0,
  platformFee: 0,
  discount: 0,
  total: 0,
  couponCode: null,
  loading: false,
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART':
      return action.payload;
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        (item) => item.foodItem._id === action.payload.foodItem._id
      );

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) =>
            item.foodItem._id === action.payload.foodItem._id
              ? { ...item, quantity: item.quantity + action.payload.quantity }
              : item
          ),
        };
      }

      return {
        ...state,
        items: [...state.items, action.payload],
      };
    }
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.foodItem._id !== action.payload),
      };
    case 'UPDATE_QUANTITY': {
      const newItems = state.items.map((item) =>
        item.foodItem._id === action.payload.foodItemId
          ? { ...item, quantity: action.payload.quantity }
          : item
      );

      return {
        ...state,
        items: newItems.filter((item) => item.quantity > 0),
      };
    }
    case 'CLEAR_CART':
      return initialState;
    case 'UPDATE_TOTALS':
      return { ...state, ...action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = useCallback((foodItem, quantity = 1) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { foodItem, quantity },
    });
  }, []);

  const removeFromCart = useCallback((foodItemId) => {
    dispatch({
      type: 'REMOVE_ITEM',
      payload: foodItemId,
    });
  }, []);

  const updateQuantity = useCallback((foodItemId, quantity) => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { foodItemId, quantity },
    });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const calculateTotal = useCallback(() => {
    let subtotal = 0;
    state.items.forEach((item) => {
      subtotal += item.foodItem.price * item.quantity;
    });

    const total = subtotal + (state.deliveryCharge || 0) - (state.discount || 0);

    dispatch({
      type: 'UPDATE_TOTALS',
      payload: {
        subtotal,
        total,
      },
    });
  }, [state.items, state.deliveryCharge, state.discount]);

  const value = {
    ...state,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    calculateTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
