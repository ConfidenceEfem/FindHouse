import React from 'react'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
const PasswordToggle = ({showPassword, toggleShowPassword}) => {



  return (
    <>
    {
        !showPassword?  <VisibilityOffIcon
        style={{
          cursor: "pointer"
        }}
        onClick={()=>{
            toggleShowPassword()
        }}
          /> : <VisibilityIcon
          style={{
            cursor: "pointer"
          }}
          onClick={()=>{
            toggleShowPassword()
        }}
          />
    }
    </>
  )
}

export default PasswordToggle