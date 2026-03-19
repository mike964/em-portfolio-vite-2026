

const DarkModeSwitch = ({ darkModeOn, setDarkModeOn }) => {

  return (
    <div
      // dir='rtl'
      className='form-check form-switch d-inline-block ms-2 align-items-center text-light'
      // style={{ backgroundColor: '#333', padding: '0.25rem 0.5rem' }}
      data-bs-theme={darkModeOn ? 'dark' : 'light'}
    >
      <label className='form-check-label' for='switchCheckDefault'>
       
        {/* {darkModeOn ? 'Dark Mode' : 'Light Mode'} */}
         <i className={ darkModeOn ? 'bi bi-moon-stars-fill mx-1' : 'bi bi-sun-fill mx-1'  }></i>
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
