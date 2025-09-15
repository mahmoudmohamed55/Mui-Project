import { Close } from "@mui/icons-material";
import { Box, Button, IconButton, Paper, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function Main() {
  let [data, setData] = useState([]);
  let [runEffect, setRunEffect] = useState(false);
  useEffect(() => {
    let res = fetch("http://localhost:3100/mydata", {
      method: "GET",
    }).then((res) => res.json());
    res.then((data) => setData(data));
  }, [runEffect]);

  // let total = data.reduce((acc, el) => acc + Number(el.price), 0);
  let total = 0;

  let handleDelete = (id) => {
    fetch(`http://localhost:3100/mydata/${id}`, {
      method: "DELETE",
    }).then((res) => res.json());
    setRunEffect(!runEffect);
  };

  return (
    <Box sx={{ width: "100%", mt: 4 }}>
      <Box>
        {data.length === 0 && (
          <Typography variant="h4" component={"p"} sx={{ textAlign: "center" }}>
            No Data Found
          </Typography>
        )}
        {data.map((el) => {
          total += Number(el.price);
          return (
            <Paper
              key={el.id}
              elevation={2}
              component={"div"}
              sx={{
                marginBlock: 2,
                width: {
                  xs: "100%",
                  sm: "50%",
                },
                marginInline: "auto",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 4,
                position: "relative",
              }}
            >
              <Typography
                sx={{ fontWeight: "bold", ml: 2, fontSize: "1.5rem" }}
                variant="h6"
                component={"p"}
              >
                {el.title}
              </Typography>
              <Typography
                sx={{ mr: 2, fontSize: "1.2rem", opacity: 0.8 }}
                variant="body1"
                component={"p"}
              >
                {el.price}
              </Typography>
              <IconButton
                onClick={() => {
                  Swal.fire({
                    title: "Are you sure?",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Yes, delete it!",
                    position: "top-end",
                  }).then((result) => {
                    if (result.isConfirmed) {
                      handleDelete(el.id);
                      Swal.fire(
                        "Deleted!",
                        "Your file has been deleted.",
                        "success"
                      );
                    }
                  });
                }}
                sx={{ position: "absolute", top: 0, right: 0 }}
              >
                <Close sx={{ color: "red", fontSize: "20px" }} />
              </IconButton>
            </Paper>
          );
        })}
        {data.length > 0 && (
          <Typography
            sx={{
              textAlign: "center",
              fontWeight: "bold",
              ml: 2,
              fontSize: "1.5rem",
            }}
            variant="h6"
            component={"p"}
            color="primary"
          >
            You spend : {total} $
          </Typography>
        )}
      </Box>

      <Button
        sx={{ bgcolor: "totti.stick" }}
        href="/create"
        variant="contained"
      >
        Create
      </Button>
    </Box>
  );
}
