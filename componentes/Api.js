import { Alert } from 'react-native';

const API_URL = '#';

// Buscar produtos
export const fetchDeus = async (setDeus) => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Erro ao buscar o Deus');
        }

        const dados = await response.json();
        console.log('Estoques recebidos da API:', dados);
        setDeus(dados.data);
    } catch (error) {
        console.error('Erro ao buscar o Deus:', error);
        throw error;
    }
};

// Criar produto
export const createDeus = async (DeusData) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(DeusData),
        });

        if (response.status === 204) {
            Alert.alert('Sucesso!', 'Cadastro realizado com sucesso');
            return {};
        }

        const textResponse = await response.text();
        console.log('Resposta bruta da API:', textResponse);

        let responseData;
        try {
            responseData = JSON.parse(textResponse);
        } catch (error) {
            console.warn('A resposta não é um JSON válido.');
            responseData = null;
        }

        if (!response.ok || !responseData) {
            throw new Error(responseData?.message || 'Erro desconhecido na API');
        }

        return responseData;
    } catch (error) {
        console.error('Erro ao cadastrar o Deus(a):', error.message);
        Alert.alert('Erro ao cadastrar', `Detalhes: ${error.message}`);
        return null;
    }
};

// Excluir produto
export const deleteDeus = async (deusId, setDeus) => {
    try {
        const response = await fetch(`${API_URL}/${deusId}`, {
            method: 'DELETE',
        });

        if (response.ok) {
            const responseData = await response.json();

            if (responseData.success) {
                Alert.alert('Sucesso!', responseData.message || 'Deus(a) excluído com sucesso');

                if (typeof setDeus === 'function') {
                    setDeus((prevDeus) =>
                        prevDeus.filter((deus) => deus.id !== deusId)
                    );
                }
            } else {
                Alert.alert('Erro', responseData.message || 'Não foi possível excluir o produto.');
            }
        } else {
            let mensagemErro = 'Erro desconhecido ao excluir o(a) Deus(a)';
            try {
                const texto = await response.text();
                const erroJson = JSON.parse(texto);
                mensagemErro = erroJson.message || mensagemErro;
            } catch (e) {
                console.warn('Resposta de erro não era JSON válido');
            }

            throw new Error(mensagemErro);
        }
    } catch (error) {
        console.error('Erro ao excluir o(a) Deus(a):', error);
        Alert.alert('Erro ao excluir', `Detalhes: ${error.message}`);
    }
};

export const updateDeus = async (deusId, updatedData, navigation) => {
    try {
        const response = await fetch(`#/${deusId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData),
        });

        if (response.status === 200) {
            Alert.alert('Sucesso!', 'Deus(a) atualizado com sucesso');
            navigation.navigate('Home');
        } else {
            const textResponse = await response.text();
            let responseData;
            try {
                responseData = JSON.parse(textResponse);
        } catch (error) {
            console.warn('A resposta não é um JSON válido.');
            responseData = null;
            }

            throw new Error(responseData?.message || 'Erro desconhecido ao atualizar o(a) Deus(a)');
        }
    } catch (error) {
        console.error('Erro ao atualizar os(as) Deus(as):', error.message);
        Alert.alert('Erro ao atualizar', 'Detalhes: ${error.message}');
    }
};
