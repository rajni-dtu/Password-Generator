import { useState, useEffect } from 'react'

export default PasswordGenerator

function PasswordGenerator() {
  const [length, setLength] = useState(8);
  const [charAllowed, setCharAllowed] = useState(true);
  const [numAllowed, setNumAllowed] = useState(true);
  const [password, setPassword] = useState('');

  function geneatePassword(){
    let str = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if(numAllowed) str += '0123456789';
    if(charAllowed) str += '!@#$%^&*()_+~`|}{[]:;?><,./-=';
    let pass = '';

    for(let i=0; i<length; i++){
      let idx = Math.floor(Math.random()*str.length);
      pass += str[idx];
    }

    setPassword(pass);
  };

  useEffect(() => {
    geneatePassword();
  }, [length, charAllowed, numAllowed]);
  // geneatePassword();

  return (
  <>
    <h1>Password: {password}</h1>
    <div className='second'>
      <input type='range' min='5' max='20' value={length} onChange={(e) => setLength(parseInt(e.target.value))}></input>
      <label>Length: {length}</label>

      <input type='checkbox' defaultChecked={charAllowed} onChange={(e) => setCharAllowed(e.target.checked)}></input>
      <label>Characters</label>

      <input type='checkbox' defaultChecked={numAllowed} onChange={(e) => setNumAllowed(e.target.checked)}></input>
      <label>Numbers</label>

    </div>
  </>
  )
}
