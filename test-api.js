// Script para explorar los datos disponibles en la API de Pokémon
const https = require('https');

function fetchPokemonData(pokemonName) {
  return new Promise((resolve, reject) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;
    
    https.get(url, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

async function main() {
  try {
    console.log(' Consultando datos de Pikachu...\n');
    const pokemon = await fetchPokemonData('pikachu');
    
    console.log(' DATOS DISPONIBLES EN LA API:\n');
    console.log('='.repeat(60));
    
    // Información básica
    console.log('\n INFORMACIÓN BÁSICA:');
    console.log(`  ID: ${pokemon.id}`);
    console.log(`  Nombre: ${pokemon.name}`);
    console.log(`  Altura: ${pokemon.height / 10}m`);
    console.log(`  Peso: ${pokemon.weight / 10}kg`);
    console.log(`  Experiencia Base: ${pokemon.base_experience}`);
    
    // Estadísticas
    console.log('\n ESTADÍSTICAS:');
    pokemon.stats.forEach(stat => {
      console.log(`  ${stat.stat.name}: ${stat.base_stat}`);
    });
    
    // Tipos
    console.log('\n TIPOS:');
    pokemon.types.forEach(type => {
      console.log(`  - ${type.type.name}`);
    });
    
    // Habilidades
    console.log('\n HABILIDADES:');
    pokemon.abilities.forEach(ability => {
      console.log(`  - ${ability.ability.name}${ability.is_hidden ? ' (Oculta)' : ''}`);
    });
    
    // Formas
    console.log('\n FORMAS:');
    console.log(`  - ${pokemon.forms.map(f => f.name).join(', ')}`);
    
    // Movimientos (primeros 10)
    console.log('\n MOVIMIENTOS (mostrando 10 de ${pokemon.moves.length}):');
    pokemon.moves.slice(0, 10).forEach(move => {
      console.log(`  - ${move.move.name}`);
    });
    console.log(`  ... y ${pokemon.moves.length - 10} más`);
    
    // Sprites
    console.log('\n  SPRITES DISPONIBLES:');
    console.log(`  Front Default: ${pokemon.sprites.front_default ? '✓' : '✗'}`);
    console.log(`  Back Default: ${pokemon.sprites.back_default ? '✓' : '✗'}`);
    console.log(`  Front Shiny: ${pokemon.sprites.front_shiny ? '✓' : '✗'}`);
    console.log(`  Back Shiny: ${pokemon.sprites.back_shiny ? '✓' : '✗'}`);
    console.log(`  Official Artwork: ${pokemon.sprites.other?.['official-artwork']?.front_default ? '✓' : '✗'}`);
    
    // Generación
    console.log('\n GENERACIÓN:');
    console.log(`  ${JSON.stringify(pokemon.game_indices.slice(0, 3), null, 2)}`);
    
    console.log('\n' + '='.repeat(60));
    console.log('\n Respuesta completa guardada en: respuesta-api.json');
    
    // Guardar respuesta completa
    const fs = require('fs');
    fs.writeFileSync('respuesta-api.json', JSON.stringify(pokemon, null, 2));
    
  } catch (error) {
    console.error(' Error:', error.message);
  }
}

main();
