import React, { useEffect, useState } from 'react';
import PhoneCard from '../../Components/PhoneCard/PhoneCard';
import { getFavorite, removeFavorite } from '../../utilities';
import EmptyFav from '../../Components/emptyFav/EmptyFav';

const Favorites = () => {
     const [displayPhone, setDisplayPhone] = useState([]);
    useEffect(()=>{
        const savePhone = getFavorite()
        setDisplayPhone(savePhone)
    },[])
    const handleDelete = (id)=>{
        removeFavorite(id)
        setDisplayPhone(getFavorite)
    }
    if(displayPhone.length <1) return <EmptyFav></EmptyFav>
    return (
       <div className='my-12'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8'>
                {
                    displayPhone.map(phone => <PhoneCard handleDelete={handleDelete} deleteable={true} key={phone.id} phone={phone}></PhoneCard>)
                }
            </div>
        </div>
    );
};

export default Favorites;