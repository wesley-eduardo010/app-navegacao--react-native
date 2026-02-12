import { useRouter } from 'expo-router';
import { StyleSheet,Text,TouchableOpacity,View } from 'react-native';


export default function Home() {
   const router = useRouter();
    return  (
        <View style={styles.container}>
            <text style={styles.title}>Bem vindo ao react native!</text>
            <text style={styles.subtitle}>Esta é a tela inicial do nosso app</text>
            <TouchableOpacity style={styles.button}onPress={()=> router.push('/detalhes')}><text style={styles.buttonText}>Ir para detalhes</text></TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#000000ff',
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#ffffffff',
        marginBottom: 16,

    },
    subtitle: {
        fontSize: 18,
        fontWeight: '500',
        color: '#ffffffff',
        marginBottom: 28,
    },
    button: {
        backgroundColor: '#ffffffff',
        paddingVertical: 16,
        paddingHorizontal: 50,
        borderRadius: 12,
    },
    buttonText: {
        color: '#7700ffff',
        fontSize: 16,
        fontWeight: '600',
    },
})

