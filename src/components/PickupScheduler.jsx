import { useState } from 'react';
import { Calendar, MapPin, Clock, Truck, CheckCircle } from 'lucide-react';
import Card from './Card';
import Button from './Button';

export default function PickupScheduler({ onSchedulePickup }) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectedPartner, setSelectedPartner] = useState('');
  const [isScheduled, setIsScheduled] = useState(false);

  const itemTypes = [
    { id: 'plastic', name: 'Plastic Bottles', icon: '🍼', points: 5 },
    { id: 'aluminum', name: 'Aluminum Cans', icon: '🥫', points: 8 },
    { id: 'paper', name: 'Paper/Cardboard', icon: '📦', points: 3 },
    { id: 'glass', name: 'Glass Bottles', icon: '🍾', points: 6 },
    { id: 'electronics', name: 'Electronics', icon: '📱', points: 20 }
  ];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const dropoffPartners = [
    { id: 'eco-center', name: 'EcoCenter Downtown', distance: '0.5 miles', rating: 4.8 },
    { id: 'green-point', name: 'GreenPoint Recycling', distance: '1.2 miles', rating: 4.6 },
    { id: 'waste-wise', name: 'WasteWise Station', distance: '2.1 miles', rating: 4.9 }
  ];

  const handleItemToggle = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSchedule = () => {
    if (selectedDate && selectedTime && selectedItems.length > 0 && selectedPartner) {
      const pickup = {
        date: selectedDate,
        time: selectedTime,
        items: selectedItems,
        partner: selectedPartner,
        status: 'scheduled'
      };
      onSchedulePickup(pickup);
      setIsScheduled(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsScheduled(false);
        setSelectedDate('');
        setSelectedTime('');
        setSelectedItems([]);
        setSelectedPartner('');
      }, 3000);
    }
  };

  const totalPoints = selectedItems.reduce((sum, itemId) => {
    const item = itemTypes.find(type => type.id === itemId);
    return sum + (item ? item.points : 0);
  }, 0);

  if (isScheduled) {
    return (
      <div className="py-6">
        <Card className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-green-800 mb-2">Pickup Scheduled!</h3>
          <p className="text-green-600 mb-4">
            We'll collect your recyclables on {selectedDate} at {selectedTime}
          </p>
          <div className="text-2xl font-bold text-primary">+{totalPoints} points earned</div>
        </Card>
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Schedule Pickup</h2>
        <p className="text-textSecondary">Choose your recyclables and pickup time</p>
      </div>

      {/* Select Items */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Truck className="w-5 h-5 text-primary" />
          What are you recycling?
        </h3>
        <div className="grid grid-cols-1 gap-3">
          {itemTypes.map((item) => (
            <div
              key={item.id}
              onClick={() => handleItemToggle(item.id)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                selectedItems.includes(item.id)
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="font-medium text-textPrimary">{item.name}</div>
                    <div className="text-sm text-textSecondary">+{item.points} points</div>
                  </div>
                </div>
                {selectedItems.includes(item.id) && (
                  <CheckCircle className="w-6 h-6 text-primary" />
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Select Date */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          Select Date
        </h3>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
      </Card>

      {/* Select Time */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          Select Time
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {timeSlots.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                selectedTime === time
                  ? 'border-primary bg-primary/5 text-primary'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </Card>

      {/* Select Partner */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          Dropoff Partner
        </h3>
        <div className="space-y-3">
          {dropoffPartners.map((partner) => (
            <div
              key={partner.id}
              onClick={() => setSelectedPartner(partner.id)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                selectedPartner === partner.id
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-textPrimary">{partner.name}</div>
                  <div className="text-sm text-textSecondary">{partner.distance} • ⭐ {partner.rating}</div>
                </div>
                {selectedPartner === partner.id && (
                  <CheckCircle className="w-6 h-6 text-primary" />
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Summary */}
      {selectedItems.length > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <div className="text-center">
            <h3 className="font-semibold text-primary mb-2">Pickup Summary</h3>
            <div className="text-sm text-textSecondary mb-3">
              {selectedItems.length} item type(s) selected
            </div>
            <div className="text-xl font-bold text-primary">+{totalPoints} points</div>
          </div>
        </Card>
      )}

      {/* Schedule Button */}
      <Button
        onClick={handleSchedule}
        disabled={!selectedDate || !selectedTime || selectedItems.length === 0 || !selectedPartner}
        className="w-full"
      >
        Schedule Pickup
      </Button>
    </div>
  );
}