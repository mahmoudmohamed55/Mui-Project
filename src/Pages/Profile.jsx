import { Box } from "@mui/material";
import useFetch from "./UseFetch";

function Profile() {
  const data = useFetch("https://fakestoreapi.com/products");
  console.log(data);

  return (
    <>
<Box sx={{display:"flex",flexDirection:"column"}}>
        {data.map((el , index) => {
        return <h5>{index + 1}.{el.title}</h5>;
      })}
</Box>
    </>
  );
}

export default Profile;
