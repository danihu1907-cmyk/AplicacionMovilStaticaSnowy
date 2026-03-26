import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Modal,
  ScrollView,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius } from '../constants/theme';
import { router } from 'expo-router';

export default function SettingScreen() {
  const colorScheme = useColorScheme();
  const themeApp = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [notifications, setNotifications] = useState({
    ventas: true,
    recienLlegados: false,
    cambiosEstado: false,
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChangePassword = () => {
    console.log('Cambiar contraseña: ', { oldPassword, newPassword, confirmPassword });
    setModalVisible(false);
  };

  const handleGuardar = () => {
    // Aquí va tu lógica de guardar
    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: "#F2F2F7" }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: Spacing.xxl }}>

        {/* Título */}
        <View style={styles.viewTop}>
          <Text style={[styles.screenTitle, { color: themeApp.text }]}>Configuración</Text>
        </View>

        {/* Información personal */}
        <Text style={styles.sectionLabel}>INFORMACIÓN PERSONAL</Text>
        <View style={[styles.card, { backgroundColor: themeApp.background }]}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>NOMBRE COMPLETO</Text>
            <TextInput
              style={[styles.input, { color: themeApp.text }]}
              placeholder="Alexishh"
              placeholderTextColor="#999"
            />
          </View>
          <View style={styles.cardDivider} />
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>FECHA DE CUMPLEAÑOS</Text>
            <TextInput
              style={[styles.input, { color: themeApp.text }]}
              placeholder="12/12/1989"
              placeholderTextColor="#999"
            />
          </View>
        </View>

        {/* Contraseña */}
        <Text style={styles.sectionLabel}>CONTRASEÑA</Text>
        <View style={[styles.card, { backgroundColor: themeApp.background }]}>
          <View style={styles.passwordRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>CONTRASEÑA ACTUAL</Text>
              <Text style={[styles.passwordDots, { color: themeApp.text }]}>••••••••</Text>
            </View>
            <TouchableOpacity style={styles.changeButton} onPress={() => setModalVisible(true)}>
              <Text style={styles.changeButtonText}>Cambiar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notificaciones */}
        <Text style={styles.sectionLabel}>NOTIFICACIONES</Text>
        <View style={[styles.card, { backgroundColor: themeApp.background }]}>
          <View style={styles.notificationItem}>
            <View>
              <Text style={[styles.notificationLabel, { color: themeApp.text }]}>Ventas</Text>
              <Text style={styles.notificationSub}>Ofertas y descuentos</Text>
            </View>
            <Switch
              value={notifications.ventas}
              onValueChange={(v) => setNotifications({ ...notifications, ventas: v })}
              trackColor={{ false: '#E0E0E0', true: '#4CAF50' }}
              thumbColor="#FFF"
            />
          </View>
          <View style={styles.cardDivider} />
          <View style={styles.notificationItem}>
            <View>
              <Text style={[styles.notificationLabel, { color: themeApp.text }]}>Recién llegados</Text>
              <Text style={styles.notificationSub}>Nuevos productos</Text>
            </View>
            <Switch
              value={notifications.recienLlegados}
              onValueChange={(v) => setNotifications({ ...notifications, recienLlegados: v })}
              trackColor={{ false: '#E0E0E0', true: '#4CAF50' }}
              thumbColor="#FFF"
            />
          </View>
          <View style={styles.cardDivider} />
          <View style={styles.notificationItem}>
            <View>
              <Text style={[styles.notificationLabel, { color: themeApp.text }]}>Estado de entrega</Text>
              <Text style={styles.notificationSub}>Cambios en tu pedido</Text>
            </View>
            <Switch
              value={notifications.cambiosEstado}
              onValueChange={(v) => setNotifications({ ...notifications, cambiosEstado: v })}
              trackColor={{ false: '#E0E0E0', true: '#4CAF50' }}
              thumbColor="#FFF"
            />
          </View>
        </View>

        {/* Botón guardar */}
        <TouchableOpacity style={styles.saveButton} onPress={handleGuardar}>
          <Text style={styles.saveButtonText}>Guardar cambios</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Modal cambiar contraseña */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Cambiar contraseña</Text>

            <View style={styles.modalInputContainer}>
              <TextInput
                style={styles.modalInput}
                placeholder="Contraseña anterior"
                placeholderTextColor="#999"
                secureTextEntry
                value={oldPassword}
                onChangeText={setOldPassword}
              />
              <TouchableOpacity style={styles.forgotLink}>
                <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalInputContainer}>
              <TextInput
                style={styles.modalInput}
                placeholder="Nueva contraseña"
                placeholderTextColor="#999"
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
              />
            </View>

            <View style={styles.modalInputContainer}>
              <TextInput
                style={styles.modalInput}
                placeholder="Confirmar nueva contraseña"
                placeholderTextColor="#999"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>

            <TouchableOpacity style={styles.modalSaveButton} onPress={handleChangePassword}>
              <Text style={styles.saveButtonText}>Guardar contraseña</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
  sectionLabel: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    fontWeight: "600",
    letterSpacing: 0.8,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xs,
    marginTop: Spacing.sm,
  },
  card: {
    marginHorizontal: Spacing.md,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    overflow: "hidden",
  },
  cardDivider: {
    height: 1,
    backgroundColor: "#F2F2F7",
  },
  inputContainer: {
    paddingVertical: Spacing.md,
  },
  inputLabel: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  input: {
    ...Typography.styles.body,
    paddingVertical: 0,
  },
  passwordRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  passwordDots: {
    ...Typography.styles.body,
    letterSpacing: 2,
    marginTop: Spacing.xs,
  },
  changeButton: {
    backgroundColor: "#E8F0FE",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.md,
  },
  changeButtonText: {
    ...Typography.styles.label,
    color: "#4A90E2",
    fontWeight: "600",
  },
  notificationItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
  },
  notificationLabel: {
    ...Typography.styles.cardTitle,
  },
  notificationSub: {
    ...Typography.styles.subtitle,
    color: "#8E8E93",
    marginTop: 2,
  },
  saveButton: {
    backgroundColor: "#5B9EE1",
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    borderRadius: Radius.md,
    paddingVertical: Spacing.md,
    alignItems: "center",
    shadowColor: "#5B9EE1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonText: {
    ...Typography.styles.button,
    color: "#FFF",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxl,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: "#D0D0D0",
    borderRadius: Radius.full,
    alignSelf: "center",
    marginBottom: Spacing.lg,
  },
  modalTitle: {
    ...Typography.styles.sectionTitle,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  modalInputContainer: {
    marginBottom: Spacing.md,
  },
  modalInput: {
    backgroundColor: "#F5F5F5",
    borderRadius: Radius.md,
    padding: Spacing.md,
    ...Typography.styles.body,
    color: "#000",
  },
  forgotLink: {
    alignSelf: "flex-end",
    marginTop: Spacing.sm,
  },
  forgotText: {
    ...Typography.styles.subtitle,
    color: "#999",
  },
  modalSaveButton: {
    backgroundColor: "#5B9EE1",
    borderRadius: Radius.md,
    padding: Spacing.md,
    alignItems: "center",
    marginTop: Spacing.sm,
  },
});