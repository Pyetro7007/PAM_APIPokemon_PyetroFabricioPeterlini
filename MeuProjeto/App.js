import React, { useState } from 'react';
import { Alert, View, ScrollView, Text, Image, Button, StyleSheet } from 'react-native';

const pokemonIniciais = [
    { id: 1, nome: "Bulbasauro" },
    { id: 4, nome: "Charmander" },
    { id: 7, nome: "Squirtle" },
];

export default function App() {
    // 1. Usando useState para gerenciar o estado
    const [idPokemon, setIdPokemon] = useState(null); // ID do Pokémon a ser buscado
    const [pokemonEscolhido, setPokemonEscolhido] = useState(null); // Dados do Pokémon escolhido

    // 2. Função para buscar os dados do Pokémon na API
    const getPokemonData = async (id) => {
        // Garantindo que um ID válido foi passado
        if (!id) return;
        
        const endpoint = `https://pokeapi.co/api/v2/pokemon/${id}/`;

        try {
            const resposta = await fetch(endpoint);
            const json = await resposta.json();

            const pokemon = {
                nome: json.name,
                // 3. Caminho da imagem corrigido: "front_default"
                img: json.sprites.other["official-artwork"].front_default, 
                peso: json.weight,
            };

            setPokemonEscolhido(pokemon); // Atualiza o estado
        } catch (error) {
            console.error(error);
            Alert.alert('Erro', 'Não foi possível carregar os dados do Pokémon');
        }
    };

    // Função que será chamada no botão
    const handlePokemonSelect = (id) => {
        // Você pode apenas chamar a função de busca diretamente
        getPokemonData(id);
    };

    return (
        // Corrigindo "style" para "styles" no container (se for este o nome no StyleSheet)
        <View style={styles.container}>
            <ScrollView>
                <View style={styles.topo}>
                    <Text style={styles.topoTitulo}>ESCOLHA SEU POKÉMON</Text>
                </View>

                {/* Exibição do Pokémon Escolhido */}
                {pokemonEscolhido !== null && (
                    <View style={styles.pokemonBox}>
                        <Text style={styles.pokemonNome}>Nome: {pokemonEscolhido.nome}</Text>
                        <Text style={styles.pokemonPeso}>Peso: Peso: {pokemonEscolhido.peso / 10} kg</Text>
                        {/* O peso vem em decigrams, é comum dividir por 10 para obter o kg */}

                        <Image 
                            resizeMode="stretch" 
                            source={{ uri: pokemonEscolhido.img }} 
                            style={styles.pokemonImg} 
                        />
                    </View>
                )}

                {/* Cards dos Pokémon Iniciais */}
                {pokemonIniciais.map(pokemon => (
                    // Adicionando uma key para evitar aviso de performance
                    <View key={pokemon.id} style={styles.cardContainer}>
                        <Text style={styles.cardTitle}>{pokemon.nome}</Text>
                        {/* Chamando a função corrigida */}
                        <Button 
                            title="Dados do pokémon" 
                            onPress={() => handlePokemonSelect(pokemon.id)} 
                        />
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

// Seus estilos
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },

    topo: { height: 100, padding: 20, paddingTop: 40, marginBottom: 20, backgroundColor: '#e73e33' },
    topoTitulo: { fontSize: 22, marginBottom: 10, color: '#fff', textAlign: 'center' },

    // Corrigi o erro de digitação: 'mrginHorizontal' -> 'marginHorizontal'
    cardContainer: { borderWidth: 1, borderColor: '#d5d5d5', borderRadius: 4, marginBottom: 10, marginHorizontal: 20, padding: 10 },
    cardTitle: { fontSize: 22, marginBottom: 20, textAlign: 'center', color: '#656565' },

    pokemonBox: { alignItems: 'center', marginVertical: 20 }, // Adicionado margem para espaçamento
    pokemonNome: { fontSize: 22, textTransform: 'capitalize' }, // Adicionado capitalize para o nome
    pokemonPeso: { fontSize: 18 },
    pokemonImg: { width: 150, height: 150, }
});