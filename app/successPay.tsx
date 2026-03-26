import styles from '@/components/styles/succesPayStyles';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Success() {
  const params = useLocalSearchParams();
  const total = params.total ? `$${parseFloat(params.total as string).toFixed(2)}` : '';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* Ícono de éxito */}
        <View style={styles.successIcon}>
          <MaterialCommunityIcons name="check-circle" size={80} color="#4CAF50" />
        </View>

        <Text style={styles.title}>¡Pago Exitoso!</Text>
        <Text style={styles.subtitle}>Tu pedido ha sido procesado correctamente</Text>

        {/* Card resumen */}
        <View style={styles.receiptCard}>
          <View style={styles.receiptHeader}>
            <MaterialCommunityIcons name="receipt" size={22} color="#333" />
            <Text style={styles.receiptTitle}>Resumen de Compra</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.receiptRow}>
            <Text style={styles.label}>Estado:</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Aprobado ✅</Text>
            </View>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.label}>Cliente:</Text>
            <Text style={styles.value}>Alexis Huerta Hernandez</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>alexishh@gmail.com</Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.label}>Dirección:</Text>
            <Text style={styles.value}>Potrero Viejo, Veracruz, 12908</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.receiptRow}>
            <Text style={styles.label}>Total pagado:</Text>
            <Text style={styles.valueHighlight}>{total}</Text>
          </View>
        </View>

        {/* Botón volver */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => router.replace('/(tabs)')}
          >
            <MaterialCommunityIcons name="home" size={20} color="#009EE3" />
            <Text style={styles.homeButtonText}>Volver al inicio</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}