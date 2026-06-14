import { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [mostrarHomenagem, setMostrarHomenagem] = useState(false);
  const [mensagemFinalLida, setMensagemFinalLida] = useState(false);

  const textoHomenagem = `Obrigado, professor Cleiton...

Definitivamente eu não fui o cara que mais se esforçou nas suas matérias, mas com certeza você foi um dos professores que mais se esforçaram para que eu e os meus colegas tivéssemos o melhor aprendizado possível.

Sou grato por todos os bons momentos, todas as conversas, todas as correções e por me ajudar sempre, mesmo vendo que eu não entendia e que provavelmente não seguiria nessa área. Sem dúvidas, acho que isso é algo que eu mais vou levar para a vida, ainda mais do que o aprendizado em programação.

Espero que você possa me desculpar, de certa forma, por eu não ter me esforçado tanto mesmo com você se esforçando para que eu aprendesse. Mas quero que saiba que seus aprendizados foram muito importantes e com certeza vou levar para a vida, juntamente com os princípios como professor que você me mostrou.

Obrigado por tudo, Cleiton. Tenho certeza de que você se tornará um dev, um professor e, principalmente, um pai melhor a cada dia.`;

  const fraseFinal = 'E agora, falo por toda turma quando digo: te amamos, Cleiton!';

  function revelarHomenagem() {
    setMostrarHomenagem(true);
  }

  function esconderHomenagem() {
    setMostrarHomenagem(false);
    setMensagemFinalLida(false);
  }

  function mostrarMensagemFinal() {
    setMensagemFinalLida(true);

    Alert.alert('Mensagem da turma', fraseFinal);
  }

  async function compartilharHomenagem() {
    try {
      await Share.share({
        message: `${textoHomenagem}\n\n${fraseFinal}`,
      });
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível compartilhar a homenagem.');
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1f2937" />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.emoji}>👨‍🏫</Text>

          <Text style={styles.titulo}>Obrigado, Cleiton</Text>

          <Text style={styles.subtitulo}>
            Uma pequena homenagem para um professor que marcou nossa caminhada.
          </Text>

          {!mostrarHomenagem && (
            <TouchableOpacity style={styles.botaoPrincipal} onPress={revelarHomenagem}>
              <Text style={styles.textoBotao}>Ler homenagem</Text>
            </TouchableOpacity>
          )}

          {mostrarHomenagem && (
            <View style={styles.areaHomenagem}>
              <Text style={styles.textoHomenagem}>{textoHomenagem}</Text>

              <TouchableOpacity style={styles.botaoFinal} onPress={mostrarMensagemFinal}>
                <Text style={styles.textoBotaoFinal}>{fraseFinal}</Text>
              </TouchableOpacity>

              {mensagemFinalLida && (
                <Text style={styles.textoConfirmacao}>
                  Mensagem final lida com carinho pela turma.
                </Text>
              )}

              <TouchableOpacity style={styles.botaoCompartilhar} onPress={compartilharHomenagem}>
                <Text style={styles.textoBotaoCompartilhar}>Compartilhar homenagem</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.botaoSecundario} onPress={esconderHomenagem}>
                <Text style={styles.textoBotaoSecundario}>Voltar para o início</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1f2937',
  },

  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 24,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  emoji: {
    fontSize: 46,
    textAlign: 'center',
    marginBottom: 8,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 12,
  },

  subtitulo: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },

  botaoPrincipal: {
    backgroundColor: '#2563eb',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },

  areaHomenagem: {
    marginTop: 10,
  },

  textoHomenagem: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    textAlign: 'justify',
    marginBottom: 24,
  },

  botaoFinal: {
    backgroundColor: '#dc2626',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },

  textoBotaoFinal: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 22,
  },

  textoConfirmacao: {
    color: '#16a34a',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '600',
  },

  botaoCompartilhar: {
    borderWidth: 2,
    borderColor: '#2563eb',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },

  textoBotaoCompartilhar: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },

  botaoSecundario: {
    padding: 12,
    alignItems: 'center',
  },

  textoBotaoSecundario: {
    color: '#6b7280',
    fontSize: 15,
    fontWeight: '600',
  },
});
