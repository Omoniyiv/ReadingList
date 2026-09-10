
import React, { useContext } from 'react';
import BookDetails from './BookDetails';
import { BookContext } from '../contexts/BookContext';


const BookList = () => {
    const { books } = useContext(BookContext);

    return books.length ? (
        <div className="book-list">
            <ul>
                {books.map((book) => (
                    <li key={book.id}>
                        <BookDetails book={book} />
                    </li> 
                ))}
            </ul>
        </div>
    ) : (
        <p className="empty">No books in your list. Hello free time...</p>
    );
}

export default BookList;