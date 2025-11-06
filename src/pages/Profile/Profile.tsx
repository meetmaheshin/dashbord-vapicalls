import { useState } from 'react';
import {
  User as UserIcon,
  Phone,
  Copy,
  Check,
  Loader2,
} from 'lucide-react';
import styles from './Profile.module.css';
import { useUser } from '../../contexts/UserContext';

const Profile = () => {
  const [copied, setCopied] = useState(false);
  const { userData, isLoading } = useUser();

  const handleCopyReferral = () => {
    if (userData?.referral_code) {
      navigator.clipboard.writeText(userData.referral_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className={styles.profile}>
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <Loader2 size={48} className={styles.spinner} style={{ display: 'inline-block' }} />
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
            Loading profile...
          </p>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className={styles.profile}>
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <p style={{ color: 'var(--text-secondary)' }}>
            No user data available
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.profile}>
      <div className={styles.grid}>
        {/* Profile Card */}
        <div className={`${styles.card} ${styles.profileCard}`}>
          <div className={styles.avatarContainer}>
            <div className={styles.avatarPlaceholder}>
              {userData.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
          <h2 className={styles.userName}>{userData.name}</h2>
          <p className={styles.userEmail}>{userData.phone_number}</p>
        </div>

        {/* User Information */}
        <div className={styles.card}>
          <h3 className={styles.sectionTitle}>
            <UserIcon size={24} />
            Personal Information
          </h3>
          
          <div className={styles.form}>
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
                  value={userData.name}
                  disabled
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label} htmlFor="phone">
                  <Phone size={16} />
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  className={styles.input}
                  value={userData.phone_number}
                  disabled
                />
              </div>
            </div>

            {userData.referral_code && (
              <div className={styles.formRow}>
                <div className={styles.formGroup} style={{ gridColumn: '1 / -1' }}>
                  <label className={styles.label} htmlFor="referral">
                    Referral Code
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input
                      id="referral"
                      type="text"
                      className={styles.input}
                      value={userData.referral_code}
                      readOnly
                      style={{ fontFamily: 'monospace', fontWeight: 600 }}
                    />
                    <button
                      type="button"
                      className={styles.button}
                      onClick={handleCopyReferral}
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                      {copied ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
