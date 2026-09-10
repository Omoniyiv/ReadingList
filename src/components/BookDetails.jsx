

import React, {useContext} from 'react';
import { BookContext } from '../contexts/BookContext';

const BookDetails = ({ book }) => {
    const { dispatch } = useContext(BookContext);


    return (

        <div className="book-details">
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <button onClick={() => dispatch({type: 'REMOVE_BOOK', id: book.id})}>Remove Book</button>
        </div>

    );
}

export default BookDetails;