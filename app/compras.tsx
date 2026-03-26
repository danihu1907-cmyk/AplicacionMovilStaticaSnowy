import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import { useColorScheme } from 'react-native';

export default function MyOrdersScreen() {
  const [activeTab, setActiveTab] = useState('entregados');
  const colorScheme = useColorScheme();
  const themeApp = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const orders = [
    { id: '1947034', date: '05-12-2019', product: 'Power Ade', quantity: 3, total: 112, status: 'entregado' },
    { id: '1947034', date: '05-12-2019', product: 'Power Ade', quantity: 3, total: 112, status: 'entregado' },
    { id: '1947034', date: '05-12-2019', product: 'Power Ade', quantity: 3, total: 112, status: 'entregado' },
    { id: '1947035', date: '10-01-2020', product: 'Takis', quantity: 2, total: 45, status: 'cancelado' },
  ];

  const filtered = orders.filter(o =>
    activeTab === 'entregados' ? o.status === 'entregado' : o.status === 'cancelado'
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: "#F2F2F7" }]}>

      {/* Título */}
      <View style={styles.viewTop}>
        <Text style={[styles.screenTitle, { color: themeApp.text }]}>Mis compras</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'entregados' && styles.activeTab]}
          onPress={() => setActiveTab('entregados')}
        >
          <Text style={[styles.tabText, activeTab === 'entregados' && styles.activeTabText]}>
            Entregados
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'cancelado' && styles.activeTab]}
          onPress={() => setActiveTab('cancelado')}
        >
          <Text style={[styles.tabText, activeTab === 'cancelado' && styles.activeTabText]}>
            Cancelados
          </Text>
        </TouchableOpacity>
      </View>

      {/* Lista */}
      <ScrollView style={styles.ordersList} showsVerticalScrollIndicator={false}>
        {filtered.map((order, index) => (
          <View key={index} style={[styles.orderCard, { backgroundColor: themeApp.background }]}>

            {/* Cabecera: número + fecha */}
            <View style={styles.orderHeader}>
              <Text style={[styles.orderId, { color: themeApp.text }]}>Orden #{order.id}</Text>
              <Text style={styles.orderDate}>{order.date}</Text>
            </View>

            {/* Bloque producto */}
            <View style={styles.productBlock}>
              <View>
                <Text style={[styles.productName, { color: themeApp.text }]}>{order.product}</Text>
                <Text style={styles.productQty}>Cantidad: {order.quantity}</Text>
              </View>
              <Text style={[styles.totalAmount, { color: themeApp.text }]}>${order.total}</Text>
            </View>

            {/* Footer: botón + estado */}
            <View style={styles.orderFooter}>
              <TouchableOpacity style={styles.detailsButton}>
                <Text style={styles.detailsButtonText}>Ver detalles</Text>
              </TouchableOpacity>
              <View style={styles.statusRow}>
                <View style={[styles.statusDot, order.status === 'entregado' ? styles.dotGreen : styles.dotRed]} />
                <Text style={[styles.statusText, order.status === 'entregado' ? styles.statusGreen : styles.statusRed]}>
                  {order.status === 'entregado' ? 'Entregado' : 'Cancelado'}
                </Text>
              </View>
            </View>

          </View>
        ))}
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  viewTop: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  screenTitle: {
    ...Typography.styles.screenTitle,
  },

  // ── Tabs ──
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  tab: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    borderRadius: Radius.md,
  },
  activeTab: {
    backgroundColor: '#000',
  },
  tabText: {
    ...Typography.styles.label,
    color: '#666',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: '600',
  },

  // ── Cards ──
  ordersList: {
    flex: 1,
    paddingHorizontal: Spacing.md,
  },
  orderCard: {
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    gap: Spacing.sm,
  },

  // Cabecera
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderId: {
    ...Typography.styles.cardTitle,
  },
  orderDate: {
    ...Typography.styles.subtitle,
    color: '#BBBBBB',
  },

  // Bloque producto
  productBlock: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: Radius.sm,
    padding: Spacing.sm,
  },
  productName: {
    ...Typography.styles.label,
    fontWeight: '600',
    marginBottom: 2,
  },
  productQty: {
    ...Typography.styles.subtitle,
    color: '#BBBBBB',
  },
  totalAmount: {
    ...Typography.styles.price,
  },

  // Footer
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailsButton: {
    borderWidth: 1.5,
    borderColor: '#000',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  detailsButtonText: {
    ...Typography.styles.label,
    color: '#000',
    fontWeight: '600',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: Radius.full,
  },
  dotGreen: { backgroundColor: '#4CAF50' },
  dotRed: { backgroundColor: '#FF3B30' },
  statusText: {
    ...Typography.styles.label,
    fontWeight: '600',
  },
  statusGreen: { color: '#4CAF50' },
  statusRed: { color: '#FF3B30' },
});