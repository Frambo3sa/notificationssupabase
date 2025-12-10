// components/ModalNotification.js
import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, ActivityIndicator } from "react-native";
import { Button } from "react-native-elements";
import Modal from "react-native-modal";
import { sendPushNotification } from "../src/services/sendNotification";

export default function ModalNotification({ visible, onClose, user, senderName = "Remetente" }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!text) return alert("Digite a mensagem");
    if (!user || !user.expo_token) return alert("Usuário selecionado não possui token de push.");

    setLoading(true);
    try {
      await sendPushNotification(user.expo_token, `Mensagem de ${senderName}`, text);
      alert("Notificação enviada!");
      setText("");
      onClose();
    } catch (err) {
      console.log("Erro enviando push:", err);
      alert("Falha ao enviar notificação.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal isVisible={visible} onBackdropPress={onClose}>
      <View style={styles.modal}>
        <Text style={styles.title}>Enviar para {user?.name}</Text>
        <TextInput
          placeholder="Digite a mensagem..."
          value={text}
          onChangeText={setText}
          style={styles.input}
        />
        {loading ? (
          <ActivityIndicator />
        ) : (
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Button title="Enviar" onPress={handleSend} />
            <Button title="Cancelar" type="outline" onPress={onClose} />
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modal: { backgroundColor: "#fff", padding: 16, borderRadius: 8 },
  title: { fontWeight: "bold", marginBottom: 8, fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 8,
    borderRadius: 6,
    marginBottom: 12,
  },
});
