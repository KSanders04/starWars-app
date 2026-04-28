import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { searchCategories } from "../../utils/constants";

const selectStyles = {
  bgcolor: "black",
  "& .MuiInputLabel-root": { color: "#000" },
  "& .MuiOutlinedInput-root": {
    "& fieldset": { borderColor: "#ffc103" },
    "&:hover fieldset": { borderColor: "#ffea00" },
    "&.Mui-focused fieldset": { borderColor: "#ffc103" },
  },
  "& .MuiSelect-select": {
    color: "#FFFFFF",
  },
};

const categoryOptions = [
  { value: searchCategories.PEOPLE, label: "People" },
  { value: searchCategories.FILMS, label: "Films" },
  { value: searchCategories.PLANETS, label: "Planets" },
  { value: searchCategories.VEHICLES, label: "Vehicles" },
  { value: searchCategories.STARSHIPS, label: "Starships" },
];

function CategorySelect({ value, onChange }) {
  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth sx={selectStyles}>
        <InputLabel id="category-select-label" className="itemTitle">
          Select
        </InputLabel>
        <Select
          labelId="category-select-label"
          id="category-select"
          value={value}
          label="Select"
          onChange={(e) => onChange(e.target.value)}
        >
          {categoryOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}

export default CategorySelect;
