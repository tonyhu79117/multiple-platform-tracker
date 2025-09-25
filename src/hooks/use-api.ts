import { useState, useEffect } from 'react';

// Mock API service for demonstration
// In production, this would connect to your Python FastAPI backend

interface ConfigData {
  keywords: string;
  region: string;
  email: string;
  frequency: string;
  description?: string;
}

interface StatusData {
  isRunning: boolean;
  lastRun?: string;
  nextRun?: string;
  totalTracked?: number;
}

interface HistoryItem {
  id: string;
  platform: "facebook" | "gumtree";
  title: string;
  price: string;
  location: string;
  publishedAt: string;
  url: string;
}

// Mock data for demonstration
const mockHistoryData: HistoryItem[] = [
  {
    id: "1",
    platform: "facebook",
    title: "iPhone 13 Pro Max 256GB Space Grey - Excellent Condition",
    price: "$1,200",
    location: "Sydney, NSW",
    publishedAt: "2024-01-25T10:30:00Z",
    url: "https://facebook.com/marketplace/item/123"
  },
  {
    id: "2", 
    platform: "gumtree",
    title: "MacBook Pro 16\" M1 Pro 2021 - Like New with Box",
    price: "$2,800",
    location: "Melbourne, VIC",
    publishedAt: "2024-01-25T09:15:00Z",
    url: "https://gumtree.com.au/item/456"
  },
  {
    id: "3",
    platform: "facebook",
    title: "Gaming Chair - Secretlab Titan Evo 2022",
    price: "$400",
    location: "Brisbane, QLD",
    publishedAt: "2024-01-25T08:45:00Z",
    url: "https://facebook.com/marketplace/item/789"
  }
];

export function useApi() {
  const [status, setStatus] = useState<StatusData>({
    isRunning: false,
    lastRun: "2024-01-25T08:00:00Z",
    nextRun: undefined,
    totalTracked: 156
  });
  
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);

  // Simulate API calls with mock data
  useEffect(() => {
    setHistory(mockHistoryData);
  }, []);

  const saveConfig = async (config: ConfigData) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Saving config:', config);
    setLoading(false);
  };

  const startTracking = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus(prev => ({
      ...prev,
      isRunning: true,
      nextRun: new Date(Date.now() + 60 * 60 * 1000).toISOString() // 1 hour from now
    }));
    setLoading(false);
  };

  const stopTracking = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setStatus(prev => ({
      ...prev,
      isRunning: false,
      nextRun: undefined
    }));
    setLoading(false);
  };

  const refreshHistory = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In real implementation, this would fetch from /api/history
    setLoading(false);
  };

  return {
    status,
    history,
    loading,
    saveConfig,
    startTracking,
    stopTracking,
    refreshHistory
  };
}