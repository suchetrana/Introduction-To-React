import React from 'react'

export default function FavLanguage() {
    const langs = ["Java", "JavaScript", "Python"];
    const res = langs.map((lang, index) => 
        <li key = {index}> {lang} </li>
    )
  return (
    <div>
      {res}
    </div>
  )
}
