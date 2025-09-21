import React, { useEffect, useState } from "react";

function Pokemon() {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [detail, setDetail] = useState(false);
  const [dataDetail, setDataDetail] = useState([]);
  const [prevUrl, setPrevUrl] = useState("");
  const [nextUrl, setNextUrl] = useState("");
  const [apiUrl, setApiUrl] = useState("https://pokeapi.co/api/v2/pokemon");

  async function getAllPokemon() {
    try {
      const resData = await fetch(apiUrl);
      const jsonData = await resData.json();

      const pokemonDetail = await Promise.all(
        jsonData.results.map(async (item) => {
          const resDataDetail = await fetch(item.url);
          return await resDataDetail.json();
        })
      );

      setPrevUrl(jsonData.previous||'');
      setNextUrl(jsonData.next||'');

      setPokemonList(pokemonDetail);
      setLoading(false); // setelah semua data selesai
    } catch (error) {
      console.error("Error fetching Pokemon:", error);
      setLoading(false);
    }
  }

  function pokemonDetail () {
     return (
     <div className="detail" onClick={()=>{setDetail(false)}}>
        <div className="item">
            <a>x</a>
            <div className="image">
                <img src={dataDetail.sprites.other.dream_world.front_default} />
            </div>
            <div className="title">
                {dataDetail.name}
            </div>
            <div className="abilities">
                {
                    dataDetail.abilities.map((item, index)=>{
                        return (
                            <span key={index}>{item.ability.name}</span>
                        )
                    })
                }
            </div>
        </div>
     </div>
    )
  }

  useEffect(() => {
    getAllPokemon();
  }, [apiUrl]);

  return (
    <div className="wrapper">
      <div className="content">

        {
            detail && pokemonDetail()
               
        }

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (

         
          <div className="grid">
            {pokemonList.map((item, index) => (
              <div className="item" key={index} onClick={()=>{setDetail(true);setDataDetail(item)}}>
                <div className="image">
                  <img
                    src={item.sprites?.front_default}
                    alt={item.name}
                    width="100"
                  />
                </div>
                <div className="title">{item.name}</div>
              </div>
            ))}
          </div>
        )}

        {
          prevUrl && (
            <div className="pagination-left">
              <button onClick={() => setApiUrl(prevUrl)}>&laquo;</button>
            </div>
          )
        }

         {
          nextUrl && (
            <div className="pagination-right">
              <button onClick={() => setApiUrl(nextUrl)}>&raquo;</button>
            </div>
          )
        }
      </div>
    </div>
  );
}

export default Pokemon;
