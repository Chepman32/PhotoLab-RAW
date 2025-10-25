/**
 * In-App Purchase Service
 * Manages IAP for Pro features
 */

import {useEffect} from 'react';
import {Platform} from 'react-native';
// import * as RNIap from 'react-native-iap'; // Commented out to avoid runtime errors in development
import {useIAPStore} from '@store';

// Product IDs
export const PRODUCT_IDS = {
  PRO: 'com.photolab.raw.pro',
  PRO_MONTHLY: 'com.photolab.raw.pro.monthly',
  PRO_YEARLY: 'com.photolab.raw.pro.yearly',
};

/**
 * Initialize IAP connection
 */
export const initIAP = async () => {
  try {
    // In production, uncomment:
    // await RNIap.initConnection();
    // const products = await RNIap.getProducts([PRODUCT_IDS.PRO, PRODUCT_IDS.PRO_MONTHLY, PRODUCT_IDS.PRO_YEARLY]);
    // useIAPStore.getState().setProducts(products);

    // Mock for development
    const mockProducts = [
      {
        id: PRODUCT_IDS.PRO,
        title: 'PhotoLab RAW Pro',
        description: 'Unlock all professional features',
        price: '$9.99',
        currency: 'USD',
        type: 'inapp' as const,
      },
      {
        id: PRODUCT_IDS.PRO_MONTHLY,
        title: 'PhotoLab RAW Pro (Monthly)',
        description: 'Monthly subscription for pro features',
        price: '$2.99',
        currency: 'USD',
        type: 'subs' as const,
      },
      {
        id: PRODUCT_IDS.PRO_YEARLY,
        title: 'PhotoLab RAW Pro (Yearly)',
        description: 'Yearly subscription for pro features',
        price: '$19.99',
        currency: 'USD',
        type: 'subs' as const,
      },
    ];

    useIAPStore.getState().setProducts(mockProducts);
    console.log('IAP initialized with mock products');
  } catch (error) {
    console.error('Failed to initialize IAP:', error);
    useIAPStore.getState().setError('Failed to load products');
  }
};

/**
 * Purchase a product
 */
export const purchaseProduct = async (productId: string) => {
  const store = useIAPStore.getState();
  store.setLoading(true);
  store.setError(null);

  try {
    // In production, uncomment:
    // const purchase = await RNIap.requestPurchase(productId);
    // await finishTransaction(purchase);

    // Mock for development
    const transactionId = `txn_${Date.now()}`;
    store.addPurchase(productId, transactionId);
    console.log(`Purchased ${productId} with transaction ${transactionId}`);

    return true;
  } catch (error: any) {
    console.error('Purchase failed:', error);
    store.setError(error.message || 'Purchase failed');
    return false;
  } finally {
    store.setLoading(false);
  }
};

/**
 * Restore purchases
 */
export const restorePurchases = async () => {
  const store = useIAPStore.getState();
  store.setLoading(true);
  store.setError(null);

  try {
    // In production, uncomment:
    // const purchases = await RNIap.getAvailablePurchases();
    // purchases.forEach(purchase => {
    //   store.addPurchase(purchase.productId, purchase.transactionId);
    // });

    // Mock for development
    console.log('Restored purchases (mock)');
    return true;
  } catch (error: any) {
    console.error('Restore failed:', error);
    store.setError(error.message || 'Failed to restore purchases');
    return false;
  } finally {
    store.setLoading(false);
  }
};

/**
 * Check if user has Pro access
 */
export const hasPro = (): boolean => {
  const {isPro} = useIAPStore.getState();
  return isPro;
};

/**
 * Hook to initialize IAP on mount
 */
export const useIAPInit = () => {
  useEffect(() => {
    initIAP();

    // Cleanup on unmount
    return () => {
      // In production, uncomment:
      // RNIap.endConnection();
    };
  }, []);
};

export default {
  initIAP,
  purchaseProduct,
  restorePurchases,
  hasPro,
  useIAPInit,
};
