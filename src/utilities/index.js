export const getFavorite = ()=>{
    const favorites = localStorage.getItem('favorite')
    if(favorites) return JSON.parse(favorites)
        return []
}

export const addFavorite = phone =>{
    const favorite = getFavorite();
    const isExist = favorite.find(fav => fav.id === phone.id)
    if(isExist) return alert("phone already exist")
    favorite.push(phone)
    // console.log(favorite)
    localStorage.setItem('favorite',JSON.stringify(favorite))
}

export const removeFavorite = id=>{
    const favorite = getFavorite();
    const remainFavorite = favorite.filter(phone => phone.id != id);
    localStorage.setItem('favorite',JSON.stringify(remainFavorite))
}



// card Related
export const getCard = ()=>{
    const card = localStorage.getItem('card')
    if(card) return JSON.parse(card)
        return []
}

export const addCard = phone =>{
    // localStorage.setItem('card',JSON.stringify(phone))
    const card = getCard();
    const isExist = card.find(fav => fav.id === phone.id)
    if(isExist) return alert("phone already exist")
    card.push(phone)
    // console.log(favorite)
    localStorage.setItem('card',JSON.stringify(card))
}

export const removeCard = id=>{
    const card = getCard();
    const remainCard = card.filter(phone => phone.id != id);
    localStorage.setItem('card',JSON.stringify(remainCard))
}