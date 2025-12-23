import React from 'react';
import * as Icons from 'lucide-react';

const CreditBalance = ({ balance }) => {
  return (
    <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Credit Balance</h3>
        <Icons.CreditCard className="w-6 h-6 text-white/80" />
      </div>
      
      <div className="mb-4">
        <p className="text-3xl font-bold">{balance.toLocaleString()}</p>
        <p className="text-white/80 text-sm mt-1">Available Credits</p>
      </div>
      
      <div className="space-y-2">
        <button className="w-full bg-white/20 backdrop-blur-sm rounded-lg py-2 px-4 text-sm font-medium hover:bg-white/30 transition-colors">
          Redeem Rewards
        </button>
        <button className="w-full bg-white text-purple-600 rounded-lg py-2 px-4 text-sm font-medium hover:bg-gray-50 transition-colors">
          Buy More Credits
        </button>
      </div>
    </div>
  );
};

export default CreditBalance;