import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Modal from './Modal';

const RegisterModal = ({ isOpen, onClose, switchToLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    disabilityType: 'None',
    accessibilityNeeds: [],
    phone: '',
    location: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();

  const disabilityTypes = [
    'None',
    'Visual impairment',
    'Hearing impairment',
    'Physical disability',
    'Neurodivergent',
    'Other'
  ];

  const accessibilityOptions = [
    'Screen reader compatible',
    'Wheelchair accessible',
    'Sign language support',
    'Remote work',
    'Flexible hours',
    'Assistive technology',
    'Quiet workspace',
    'Visual aids'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await register(formData);
    
    if (result.success) {
      onClose();
      setFormData({
        name: '',
        email: '',
        password: '',
        disabilityType: 'None',
        accessibilityNeeds: [],
        phone: '',
        location: ''
      });
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAccessibilityChange = (option) => {
    const updated = formData.accessibilityNeeds.includes(option)
      ? formData.accessibilityNeeds.filter(item => item !== option)
      : [...formData.accessibilityNeeds, option];
    
    setFormData({ ...formData, accessibilityNeeds: updated });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Register for JobAccess">
      <form onSubmit={handleSubmit} className="space-y-4 max-h-96 overflow-y-auto">
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Password * (min 6 characters)
          </label>
          <input
            type="password"
            id="password"
            name="password"
            required
            minLength={6}
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="disabilityType" className="block text-sm font-medium text-gray-700 mb-1">
            Disability Type
          </label>
          <select
            id="disabilityType"
            name="disabilityType"
            value={formData.disabilityType}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {disabilityTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Accessibility Needs (select all that apply)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {accessibilityOptions.map(option => (
              <label key={option} className="flex items-center text-sm">
                <input
                  type="checkbox"
                  checked={formData.accessibilityNeeds.includes(option)}
                  onChange={() => handleAccessibilityChange(option)}
                  className="rounded border-gray-300 text-primary focus:ring-primary mr-2"
                />
                {option}
              </label>
            ))}
          </div>
        </div>
        
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary flex-1 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary flex-1"
          >
            Cancel
          </button>
        </div>
        
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={switchToLogin}
            className="text-primary hover:underline text-sm"
          >
            Already have an account? Login here
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default RegisterModal;