import {Box} from "@chakra-ui/react";
import './App.css'

const App = () =>{

  return(
    <>
    <Box className="body">
      <Box className="kotak">   
      </Box>
      <Box className="kotak1">
      <Box className="spasi"> </Box> 
      <Box className="lingkaran"> </Box>
      <Box className="spasi"> </Box>
      <Box className="txtcolumn"> 
        <input type="text"  class="input" placeholder=" User Name"/>
        <input type="text"  class="input" placeholder=" Password"/>
      </Box>
      <Box className="tombol">
      <input type="submit" value="Login"  />
      
      </Box>

      </Box>
      
    </Box>
    </>
  );
};
export default App;