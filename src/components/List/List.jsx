import React, { useState } from 'react';
import styles from './list.module.css';
// import strikeIcon from '../../assets/square.png';
import strikeIcon from '../../assets/square.png'
import deleteIcon from '../../assets/bin (1).png';
import editIcon from '../../assets/pencil.png'; // ✏️ <-- add an edit icon
import saveIcon from '../../assets/save-instagram.png'; // 💾 optional save icon

const List = ({ items = [], onDelete, onStrike, onEdit }) => {
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState('');

  const startEditing = (index, currentText) => {
    setEditIndex(index);
    setEditText(currentText);
  };

  const saveEdit = (index) => {
    if (editText.trim() !== '') {
      onEdit(index, editText.trim());
      setEditIndex(null);
      setEditText('');
    }
  };

  return (
    <ul className={styles.listitems}>
      {items.length === 0 ? (
        <p>No tasks added yet</p>
      ) : (
        items.map((data, id) => (
          <li key={id} className={styles.listitem}>
            {editIndex === id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className={styles.editInput}
                  onKeyDown={(e) => {
                     if (e.key === "Enter") saveEdit(id);
                    }}
                />
                <button className={styles.btn} onClick={() => saveEdit(id)}>
                  <img className={styles.icon} src={saveIcon} alt="Save" />
                </button>
              </>
            ) : (
              <>
                <span
                  style={{
                    textDecoration: data.done ? 'line-through' : 'none',
                    marginRight: '10px',
                  }}
                >
                  {data.text}
                </span>

                <div className={styles.buttons}>
                  <button className={styles.btn} onClick={() => onStrike(id)}>
                    <img className={styles.icon} src={strikeIcon} alt="Strike" />
                  </button>

                  <button
                    className={styles.btn}
                    onClick={() => startEditing(id, data.text)}
                  >
                    <img className={styles.icon} src={editIcon} alt="Edit" />
                  </button>

                  <button className={styles.btn} onClick={() => onDelete(id)}>
                    <img className={styles.icon} src={deleteIcon} alt="Delete" />
                  </button>
                </div>
              </>
            )}
          </li>
        ))
      )}
    </ul>
  );
};

export default List;
