import React, { useState, useEffect } from 'react';
import { View, Alert, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, IconButton } from 'react-native-paper';
import { fetchDeus, deleteDeus } from './Api';
import { useFocusEffect } from '@react-navigation/native'

export default function Home({ navigation }) {
    const [deus, setDeus] = useState([]);

    useEffect(() => {
        fetchDeus(setDeus);
    }, []);

    const handleDelete = (id) => {
        Alert.alert(
            'Confirmação',
            'Tem certeza de que deseja deletar este Deus?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Deletar',
                    onPress: () => deleteDeus(id, setDeus),
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Lista de Deuses </Text>
            <FlatList
                data={deus}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <Card style={styles.card}>
                        <View style={styles.cardContent}>
                            <View style={styles.infoColumn}>
                                <Text style={styles.title}>Id: {item.id}</Text>
                                <Text>Nome: {item.nome}</Text>
                                <Text>Titulo: {item.titulo}</Text>
                                <Text>Religião: {item.religiao}</Text>
                                <Text>Região {item.regiao}</Text>
                                <Text>Descrição {item.descricao}</Text>
                            </View>
                            <View style={styles.actionColumn}>
                                <IconButton
                                    icon="pencil"
                                    size={24}
                                    iconColor="#3498db"
                                    onPress={() => navigation.navigate('Alterar', { deus: item })}
                                />
                                <IconButton
                                    icon="delete"
                                    size={24}
                                    iconColor="#e74c3c"
                                    onPress={() => handleDelete(item.id)}
                                />
                            </View>
                        </View>
                    </Card>
                )}
            />

            <TouchableOpacity
                style={styles.floatingButtom}
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.plusIcon}> + </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    card: {
        marginBottom: 5,
        elevation: 3,
        borderRadius: 8,
        backgroundColor: '#fff',
    },
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 5,
    },
    infoColumn: {
        flex: 1,
        justifyContent: 'center',
    },
    actionColumn: {
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    title: {
        fontWeight: 'bold',
        marginBottom: 4,
    },
    floatingButtom: {
        position: 'absolute',
        bottom: 20,
        alignSelf: 'center',
        backgroundColor: "#27ae60",
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
    plusIcon: {
        color: '#fff',
        fontSize: 32,
        lineHeight: 36,
        marginBottom: 2,
    },
});
