import { useState, useEffect } from 'react';
import { ShoppingBag, X } from 'lucide-react';

interface OrderItem {
  id: string;
  title: string;
  quantity: number;
  price: string;
}

interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: 'completed' | 'pending';
}

interface OrderHistoryProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderHistory({ isOpen, onClose }: OrderHistoryProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (isOpen) {
      const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      setOrders(savedOrders);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
  };

  const handleBack = () => {
    setSelectedOrder(null);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-obsidian rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[rgba(245,240,235,0.1)]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[rgba(245,240,235,0.1)]">
          <h2 className="font-display text-2xl font-medium text-alabaster">
            {selectedOrder ? 'Order Details' : 'Order History'}
          </h2>
          <button
            onClick={onClose}
            className="text-mist hover:text-alabaster transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {selectedOrder ? (
            /* Order Details View */
            <div>
              <button
                onClick={handleBack}
                className="text-gold hover:text-yellow-400 transition-colors mb-4 text-sm"
              >
                ← Back to Orders
              </button>

              <div className="space-y-6">
                {/* Order Info */}
                <div className="bg-onyx p-4 rounded-lg border border-[rgba(245,240,235,0.1)]">
                  <div className="flex justify-between mb-3">
                    <div>
                      <p className="text-mist text-xs">Order Number</p>
                      <p className="text-alabaster font-display text-lg">{selectedOrder.id}</p>
                    </div>
                    <div>
                      <p className="text-mist text-xs">Order Date</p>
                      <p className="text-alabaster font-display text-lg">
                        {new Date(selectedOrder.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-mist text-xs">Status</p>
                    <p className={`font-medium text-sm ${
                      selectedOrder.status === 'completed' ? 'text-green-400' : 'text-yellow-400'
                    }`}>
                      {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div>
                  <h3 className="text-alabaster font-medium mb-4">Items</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item) => (
                      <div
                        key={item.id}
                        className="border-b border-[rgba(245,240,235,0.1)] pb-3 last:border-b-0"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-alabaster text-sm font-medium">{item.title}</p>
                            <p className="text-mist text-xs mt-1">Quantity: {item.quantity}</p>
                          </div>
                          <p className="text-gold font-medium">${item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="bg-onyx p-4 rounded-lg border border-[rgba(245,240,235,0.1)]">
                  <div className="flex justify-between items-center">
                    <span className="text-mist">Total</span>
                    <span className="text-gold font-display text-xl">
                      ${selectedOrder.total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : orders.length === 0 ? (
            /* Empty State */
            <div className="text-center py-12">
              <ShoppingBag className="mx-auto mb-4 text-mist opacity-50" size={48} />
              <p className="text-mist font-light">No orders yet</p>
              <p className="text-mist text-xs mt-2">Start shopping to see your order history</p>
            </div>
          ) : (
            /* Orders List */
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-onyx p-4 rounded-lg border border-[rgba(245,240,235,0.1)] hover:border-gold/30 transition-colors cursor-pointer"
                  onClick={() => handleViewOrder(order)}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="text-alabaster font-medium">{order.id}</p>
                      <p className="text-mist text-xs mt-1">
                        {new Date(order.date).toLocaleDateString()} at{' '}
                        {new Date(order.date).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold font-display text-lg">
                        ${order.total.toFixed(2)}
                      </p>
                      <p className={`text-xs mt-1 ${
                        order.status === 'completed' ? 'text-green-400' : 'text-yellow-400'
                      }`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </p>
                    </div>
                  </div>
                  <p className="text-mist text-xs">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
