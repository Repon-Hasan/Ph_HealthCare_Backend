//First start
import app from "./app";
// Start the server  
const bootstrap=()=>{
     try {
app.listen(process.env.PORT || 4000, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT || 4000}`);
});
     } catch (error) {
           console.log("Failed Start to server:",error)
     }
}
bootstrap()
//First end