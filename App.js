// App.js
import { useEffect, useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { Button } from "react-native-elements";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ModalNotification from "./components/ModalNotification";

import { registerUser, loginUser, getAllUsers } from "./src/services/userService";

export default function App() {
  const [screen, setScreen] = useState("login");
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const [loggedUser, setLoggedUser] = useState(null);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // ----------------------------------------------------
  // 🔥 CLEAR STORAGE — APENAS PARA CORRIGIR O BUG
  // ----------------------------------------------------
  useEffect(() => {
    AsyncStorage.clear().then(() => {
      console.log("AsyncStorage LIMPO (REMOVER depois)");
    });
  }, []);
  // ----------------------------------------------------
  // 🔥 REMOVE ESSE BLOCO DEPOIS QUE FUNCIONAR
  // ----------------------------------------------------

  // ----------------------------------------------------
  // CARREGAR LOGIN SALVO
  // ----------------------------------------------------
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem("user");
        if (saved) {
          setLoggedUser(JSON.parse(saved));
          setScreen("home");
        }
      } catch (e) {
        console.log("Erro ao carregar usuário salvo:", e);
      }
    })();
  }, []);

  // ----------------------------------------------------
  // CARREGAR LISTA DE USUÁRIOS
  // ----------------------------------------------------
  async function loadUsers() {
    try {
      setLoadingUsers(true);
      const data = await getAllUsers();
      setUsers(data);
    } catch (e) {
      console.log("Erro ao carregar usuários:", e);
    } finally {
      setLoadingUsers(false);
    }
  }

  useEffect(() => {
    if (screen === "home") loadUsers();
  }, [screen]);

  // ----------------------------------------------------
  // REGISTRO
  // ----------------------------------------------------
  async function registerUserHandler() {
    if (!name || !email || !pass) return alert("Preencha tudo!");

    try {
      await registerUser({ name, email, pass });
      alert("Cadastrado com sucesso!");
      setScreen("login");
    } catch (e) {
      console.log(e);
      alert("Erro ao cadastrar!");
    }
  }

  // ----------------------------------------------------
  // LOGIN
  // ----------------------------------------------------
  async function login() {
    try {
      const user = await loginUser(email, pass);

      if (!user) return alert("Credenciais incorretas!");

      await AsyncStorage.setItem("user", JSON.stringify(user));
      setLoggedUser(user);
      setScreen("home");
    } catch (e) {
      console.log(e);
      alert("Erro ao fazer login!");
    }
  }

  // ==================================================================
  // TELAS
  // ==================================================================

  // -------------------- TELA DE CADASTRO --------------------
  if (screen === "register")
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Cadastro</Text>

        <TextInput placeholder="Nome" style={styles.input} value={name} onChangeText={setName} />
        <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
        <TextInput placeholder="Senha" secureTextEntry style={styles.input} value={pass} onChangeText={setPass} />

        <Button title="Cadastrar" onPress={registerUserHandler} />
        <Button type="clear" title="Já tenho uma conta" onPress={() => setScreen("login")} />
      </View>
    );

  // -------------------- TELA DE LOGIN --------------------
  if (screen === "login")
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Login</Text>

        <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
        <TextInput placeholder="Senha" secureTextEntry style={styles.input} value={pass} onChangeText={setPass} />

        <Button title="Entrar" onPress={login} />
        <Button type="clear" title="Criar conta" onPress={() => setScreen("register")} />
      </View>
    );

  // -------------------- HOME --------------------
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Usuários Cadastrados</Text>

      {loadingUsers && (
        <Text style={{ marginBottom: 20, fontSize: 16 }}>Carregando usuários...</Text>
      )}

      <FlatList
        data={users.filter(u => u.id !== (loggedUser ? loggedUser.id : -1))}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.user}
            onPress={() => {
              setSelectedUser(item);
              setModalVisible(true);
            }}
          >
            <Text style={styles.userText}>{item.name} — {item.email}</Text>
          </TouchableOpacity>
        )}
      />

      <ModalNotification
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        user={selectedUser}
        senderName={loggedUser ? loggedUser.name : "Remetente"}
      />
    </View>
  );
}

// ==================================================================
// ESTILOS
// ==================================================================
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
  title: { fontSize: 24, marginBottom: 20, fontWeight: "bold" },
  user: { padding: 15, borderWidth: 1, borderRadius: 8, marginBottom: 10 },
  userText: { fontSize: 16 }
});
