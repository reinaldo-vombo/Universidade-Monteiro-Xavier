import React from 'react';
import { Document, Page, View, Text, Image, StyleSheet } from '@react-pdf/renderer';
import QRCodeLib from 'qrcode';
import { TExamePayment } from '../../types';
import { styles } from './style';

interface PaymentReceiptPDFProps {
   payment: TExamePayment;
   logoUrl?: string;
}

export const PaymentReceiptPDF: React.FC<PaymentReceiptPDFProps> = ({ payment, logoUrl }) => {
   const { id, status, paymentItems, transactionRef, canditateId, totalAmount } = payment;

   const formatCurrency = (amount: number) =>
      new Intl.NumberFormat('pt-MZ', { style: 'currency', currency: 'AOA' }).format(amount);

   // Generate QR code as data URL
   const [qrDataUrl, setQrDataUrl] = React.useState<string>('');

   React.useEffect(() => {
      const generateQR = async () => {
         const qrContent = JSON.stringify({
            id,
            transactionRef,
            totalAmount,
            status,
         });
         const url = await QRCodeLib.toDataURL(qrContent, {
            width: 200,
            margin: 2,
            color: { dark: '#000', light: '#fff' },
         });
         setQrDataUrl(url);
      };
      generateQR();
   }, [id, transactionRef, totalAmount, status]);



   return (
      <Document>
         <Page size="A4" style={styles.page}>
            {/* Header with logo */}
            <View style={styles.header}>
               {logoUrl ? (
                  <Image style={styles.logo} src={logoUrl} />
               ) : (
                  <View style={[styles.logo, { backgroundColor: '#e5e7eb' }]} />
               )}
               <View>
                  <Text style={styles.title}>Comprovativo de Pagamento</Text>
                  <Text style={styles.subtitle}>ID: {id}</Text>
               </View>
            </View>

            {/* Body */}
            <View style={styles.row}>
               <Text style={styles.label}>Candidato</Text>
               <Text style={styles.value}>{canditateId}</Text>
            </View>
            <View style={styles.row}>
               <Text style={styles.label}>Referência</Text>
               <Text style={styles.value}>{transactionRef || '—'}</Text>
            </View>
            <View style={styles.row}>
               <Text style={styles.label}>Estado</Text>
               <Text style={[styles.value, { color: status === 'PAID' ? '#16a34a' : '#ca8a04' }]}>
                  {status === 'PAID' ? 'Pago' : 'Pendente'}
               </Text>
            </View>
            <View style={styles.row}>
               <Text style={styles.label}>Total</Text>
               <Text style={styles.total}>{formatCurrency(totalAmount)}</Text>
            </View>

            {/* Items */}
            {paymentItems.length > 0 && (
               <View style={styles.itemsSection}>
                  <Text style={styles.itemsTitle}>Itens</Text>
                  {paymentItems.map((item, idx) => (
                     <Text key={idx} style={styles.item}>
                        • {item.entityType}
                     </Text>
                  ))}
               </View>
            )}

            {/* QR Code */}
            {qrDataUrl && (
               <View style={styles.qrSection}>
                  <Image style={styles.qrCode} src={qrDataUrl} />
                  <Text style={styles.qrLabel}>Escaneie para verificar</Text>
               </View>
            )}

            {/* Footer */}
            <View style={styles.footer}>
               <Text>Documento gerado electronicamente</Text>
            </View>
         </Page>
      </Document>
   );
};