import styled from "@emotion/styled";
import { ArrowForwardIos } from "@mui/icons-material";
import {
  FormControl,
  InputAdornment,
  TextField,
  Button,
  Typography,
} from "@mui/material";
import { purple, red } from "@mui/material/colors";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Create() {
  let [form, setForm] = useState({ title: "", price: "" });
let navigate = useNavigate();
  let handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title === "" || form.price === "") return;
    try {
      let res = await fetch("http://localhost:3100/mydata", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...form }),
      });
      if (res.ok) {
        let data = await res.json();
        console.log(data);
        setForm({ title: "", price: "" });
        navigate("/main");
      }
    } catch (err) {
      console.log(err);
    }
  };

  let handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "price" ? Number(value) : value });
  };

  const ColorButton = styled(Button)(({ theme }) => ({
    color: theme.palette.getContrastText(purple[500]),
    [theme.breakpoints.up("sm")]: {
      backgroundColor: red[500],
    },
    backgroundColor: purple[500],
    "&:hover": {
      backgroundColor: purple[700],
    },
  }));

  return (
    <form style={{ width: "100%" , marginInline:"auto"}} onSubmit={handleSubmit}>
      <FormControl
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          m: 1,
          width: "100%",
        }}
        variant="standard"
        autoComplete="off"
      >
        <TextField
          onChange={handleChange}
          value={form.title}
          name="title"
          label="Transaction Title"
          id="filled-start-adornment"
          sx={{ m: 1, width: { xs: "100%", sm: "300px", md: "400px" } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">👉</InputAdornment>
              ),
            },
          }}
          variant="filled"
          autoComplete="off"
        />

        <TextField
          onChange={handleChange}
          label="Transaction Price"
          id="filled-start-adornment"
         sx={{ m: 1, width: { xs: "100%", sm: "300px", md: "400px" } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">$</InputAdornment>
              ),
            },
          }}
          name="price"
          value={form.price}
          variant="filled"
          autoComplete="off"
        />

        <ColorButton
          type="submit"
          endIcon={<ArrowForwardIos />}
          variant="contained"
          sx={{ m: 1, width: "150px" }}
        >
          Submit
        </ColorButton>

        <Typography variant="h3" component={"p"} color="totti">
          Main
        </Typography>
      </FormControl>
    </form>
  );
}
export default Create;
