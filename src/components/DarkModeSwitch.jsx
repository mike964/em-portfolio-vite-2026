import React, { useEffect, useState } from 'react'

const DarkModeSwitch = ({ darkModeOn, setDarkModeOn }) => {



  return (
    <div
      dir='rt'
      className='form-check form-switch d-inline-block ms-2 rounded text-light'
      // style={{ backgroundColor: '#333', padding: '0.25rem 0.5rem' }}
      data-bs-theme={darkModeOn ? 'dark' : 'light'}
    >
      <label className='form-check-label' for='switchCheckDefault'>
        <i className='bi bi-moon-stars-fill mx-1'></i>
        {darkModeOn ? 'Dark Mode' : 'Light Mode'}
      </label>
      <input
        className='form-check-input'
        type='checkbox'
        id='darkSwitch'
        onChange={() => setDarkModeOn(!darkModeOn)}
        checked={darkModeOn}
      />
    </div>
  )
}

export default DarkModeSwitch
