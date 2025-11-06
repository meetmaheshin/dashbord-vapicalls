import { useState } from 'react';
import {
  User as UserIcon,
  Mail,
  Phone,
  Calendar,
  Camera,
  Save,
  Lock,
  Shield,
  Key,
  Crown,
} from 'lucide-react';
import styles from './Profile.module.css';
import { User, Subscription, SubscriptionUsage } from '../../types';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  // Mock data - Replace with actual API calls
  const [user, setUser] = useState<User>({
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://i.pravatar.cc/150?img=47',
    joinedDate: '2024-01-15',
    twoFactorEnabled: false,
  });

  const subscription: Subscription = {
    id: 'sub_001',
    planName: 'Premium',
    status: 'active',
    currentPeriodStart: '2025-11-01',
    currentPeriodEnd: '2025-12-01',
    autoRenew: true,
    price: 29.99,
    currency: 'USD',
  };

  const usage: SubscriptionUsage = {
    conversationMinutes: 180,
    conversationLimit: 300,
    messagesCount: 450,
    messagesLimit: 1000,
    periodStart: '2025-11-01',
    periodEnd: '2025-12-01',
  };

  const handleSave = async () => {
    // TODO: Replace with actual API call
    // await api.put(ENDPOINTS.USER.UPDATE_PROFILE, user);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handlePasswordChange = () => {
    // TODO: Implement password change modal
    alert('Password change functionality - Integrate with your API');
  };

  const handleToggle2FA = async () => {
    const newState = !twoFactorEnabled;
    setTwoFactorEnabled(newState);
    
    // TODO: Replace with actual API call
    // const endpoint = newState ? ENDPOINTS.USER.ENABLE_2FA : ENDPOINTS.USER.DISABLE_2FA;
    // await api.post(endpoint);
    
    alert(`2FA ${newState ? 'enabled' : 'disabled'}`);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // TODO: Upload to server
      // const formData = new FormData();
      // formData.append('avatar', file);
      // await api.post(ENDPOINTS.USER.UPLOAD_AVATAR, formData);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={styles.profile}>
      <div className={styles.grid}>
        {/* Profile Card */}
        <div className={`${styles.card} ${styles.profileCard}`}>
          <div className={styles.avatarContainer}>
            <img src={user.avatar} alt={user.name} className={styles.avatar} />
            <label className={styles.avatarUpload}>
              <Camera size={18} />
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
              />
            </label>
          </div>
          <h2 className={styles.userName}>{user.name}</h2>
          <p className={styles.userEmail}>{user.email}</p>
          
          <div className={styles.userStats}>
            <div className={styles.stat}>
              <div className={styles.statValue}>
                {new Date(user.joinedDate).toLocaleDateString('en-US', {
                  month: 'short',
                  year: 'numeric',
                })}
              </div>
              <div className={styles.statLabel}>Member Since</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statValue}>
                {subscription.status === 'active' ? subscription.planName : 'Free'}
              </div>
              <div className={styles.statLabel}>Plan</div>
            </div>
          </div>
        </div>

        {/* User Information */}
        <div className={styles.card}>
          <h3 className={styles.sectionTitle}>
            <UserIcon size={24} />
            Personal Information
          </h3>
          
          <form className={styles.form}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="name">
                  <UserIcon size={16} />
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  className={styles.input}
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="email">
                  <Mail size={16} />
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  className={styles.input}
                  value={user.email}
                  onChange={(e) => setUser({ ...user, email: e.target.value })}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="phone">
                  <Phone size={16} />
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  className={styles.input}
                  value={user.phone}
                  onChange={(e) => setUser({ ...user, phone: e.target.value })}
                  disabled={!isEditing}
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="joined">
                  <Calendar size={16} />
                  Joined Date
                </label>
                <input
                  id="joined"
                  type="text"
                  className={styles.input}
                  value={new Date(user.joinedDate).toLocaleDateString()}
                  disabled
                />
              </div>
            </div>

            <div className={styles.formActions}>
              {isEditing ? (
                <>
                  <button
                    type="button"
                    className={styles.button}
                    onClick={handleSave}
                  >
                    <Save size={20} />
                    Save Changes
                  </button>
                  <button
                    type="button"
                    className={`${styles.button} ${styles.buttonSecondary}`}
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
              )}
            </div>
          </form>

          {/* Security Section */}
          <div className={styles.securitySection}>
            <h3 className={styles.sectionTitle}>
              <Shield size={24} />
              Security Settings
            </h3>

            <div className={styles.securityItem}>
              <div className={styles.securityInfo}>
                <h4 className={styles.securityTitle}>
                  <Lock size={18} />
                  Password
                </h4>
                <p className={styles.securityDescription}>
                  Change your password to keep your account secure
                </p>
              </div>
              <button
                className={`${styles.button} ${styles.buttonSecondary}`}
                onClick={handlePasswordChange}
              >
                <Key size={18} />
                Change Password
              </button>
            </div>

            <div className={styles.securityItem}>
              <div className={styles.securityInfo}>
                <h4 className={styles.securityTitle}>
                  <Shield size={18} />
                  Two-Factor Authentication
                </h4>
                <p className={styles.securityDescription}>
                  Add an extra layer of security to your account
                </p>
              </div>
              <div
                className={`${styles.toggle} ${
                  twoFactorEnabled ? styles.active : ''
                }`}
                onClick={handleToggle2FA}
              >
                <div className={styles.toggleSlider}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Card */}
      <div className={styles.subscriptionCard}>
        <div className={styles.subscriptionHeader}>
          <div>
            <div className={styles.planName}>
              <Crown size={24} style={{ display: 'inline', marginRight: '0.5rem' }} />
              {subscription.planName} Plan
            </div>
            <div className={styles.planPrice}>
              ${subscription.price}/{subscription.currency}
            </div>
          </div>
          <span className={styles.badge}>{subscription.status}</span>
        </div>

        <div className={styles.usageStats}>
          <div className={styles.usageStat}>
            <h4>Conversation Minutes</h4>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{
                  width: `${(usage.conversationMinutes / usage.conversationLimit) * 100}%`,
                }}
              ></div>
            </div>
            <p className={styles.usageText}>
              {usage.conversationMinutes} / {usage.conversationLimit} minutes
            </p>
          </div>

          <div className={styles.usageStat}>
            <h4>Messages</h4>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{
                  width: `${(usage.messagesCount / usage.messagesLimit) * 100}%`,
                }}
              ></div>
            </div>
            <p className={styles.usageText}>
              {usage.messagesCount} / {usage.messagesLimit} messages
            </p>
          </div>
        </div>

        <p style={{ marginTop: '1rem', opacity: 0.8, fontSize: '0.875rem' }}>
          Period: {new Date(usage.periodStart).toLocaleDateString()} -{' '}
          {new Date(usage.periodEnd).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default Profile;
