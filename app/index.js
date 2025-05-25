import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { MaterialIcons } from '@expo/vector-icons'; // Importar ícones

export default function LoginScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#E0F2F7" />
      <View style={styles.container}>
        {/* Ícone do App (Exemplo) */}
        <MaterialIcons name="home-work" size={64} color="#00796B" style={styles.logoIcon} />

        <Text style={styles.title}>iMorador</Text>
        <Text style={styles.subtitle}>Acesso seguro ao seu condomínio</Text>

        {/* Input CPF com Ícone */}
        <View style={styles.inputContainer}>
          <MaterialIcons name="person-outline" size={24} color="#757575" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="CPF"
            placeholderTextColor="#757575"
            keyboardType="numeric" // Alterado para numeric, assumindo que CPF são números
          />
        </View>

        {/* Input Senha com Ícone */}
        <View style={styles.inputContainer}>
          <MaterialIcons name="lock-outline" size={24} color="#757575" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#757575"
            secureTextEntry
          />
        </View>

        {/* Botão Entrar com Ícone */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/menu")} // Navegação ao Menu
        >
          <MaterialIcons name="login" size={20} color="#FFFFFF" style={styles.buttonIcon} />
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkContainer}>
          <Text style={styles.link}>Esqueci minha senha</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#E0F2F7', // Um azul claro suave como fundo
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30, // Aumentar padding horizontal
  },
  logoIcon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 36, // Aumentar tamanho do título
    fontWeight: "bold",
    color: "#004D40", // Verde escuro para o título
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#00796B", // Verde médio para o subtítulo
    marginBottom: 40, // Aumentar espaço abaixo do subtítulo
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: "100%",
    height: 55, // Aumentar altura
    backgroundColor: "#FFFFFF",
    borderColor: "#B2DFDB", // Borda verde clara
    borderWidth: 1,
    borderRadius: 12, // Aumentar borda arredondada
    marginBottom: 20, // Aumentar espaço entre inputs
    paddingHorizontal: 15,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: "#004D40",
  },
  button: {
    flexDirection: 'row', // Para alinhar ícone e texto
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#00796B", // Verde principal para o botão
    paddingVertical: 16, // Aumentar padding vertical
    borderRadius: 12, // Aumentar borda arredondada
    width: "100%",
    marginTop: 15, // Aumentar espaço acima do botão
    elevation: 3, // Sombra leve
  },
  buttonIcon: {
    marginRight: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 18, // Aumentar tamanho do texto do botão
    fontWeight: "bold",
  },
  linkContainer: {
    marginTop: 25, // Aumentar espaço acima do link
  },
  link: {
    color: "#00796B",
    fontSize: 14,
    textDecorationLine: "underline",
  },
});
