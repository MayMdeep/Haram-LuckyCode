import { useState } from 'react';
import { Toaster } from 'sonner@2.0.3';
import { motion, AnimatePresence } from 'motion/react';
import { QRLandingPage } from './components/pages/QRLandingPage';
import { VerificationPage } from './components/pages/VerificationPage';
import { DashboardPage } from './components/pages/DashboardPage';

type Page = 'qr-landing' | 'verification' | 'dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('qr-landing');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [transactionId, setTransactionId] = useState('');

  const handleStart = () => {
    setCurrentPage('verification');
  };

  const handleVerificationContinue = (phone: string, txId: string) => {
    setPhoneNumber(phone);
    setTransactionId(txId);
    setCurrentPage('dashboard');
  };

  const handleBackToQR = () => {
    setCurrentPage('qr-landing');
    setPhoneNumber('');
    setTransactionId('');
  };

  return (
    <>
      <Toaster position="top-center" richColors />
      
      <AnimatePresence mode="wait">
        {currentPage === 'qr-landing' && (
          <motion.div
            key="qr-landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <QRLandingPage onStart={handleStart} />
          </motion.div>
        )}

        {currentPage === 'verification' && (
          <motion.div
            key="verification"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <VerificationPage
              onContinue={handleVerificationContinue}
              onBack={handleBackToQR}
            />
          </motion.div>
        )}

        {currentPage === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <DashboardPage onBack={handleBackToQR} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}