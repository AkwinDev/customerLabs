"use client";

import React, { useState } from "react";
import { Button, Drawer, TextField, IconButton, MenuItem } from "@mui/material";
import { Add, Remove, ArrowBack } from "@mui/icons-material";

interface SchemaOption {
  label: string;
  value: string;
  type: "user" | "group";
}

const schemaOptions: SchemaOption[] = [
  { label: "First Name", value: "first_name", type: "user" },
  { label: "Last Name", value: "last_name", type: "user" },
  { label: "Gender", value: "gender", type: "user" },
  { label: "Age", value: "age", type: "user" },
  { label: "Account Name", value: "account_name", type: "group" },
  { label: "City", value: "city", type: "group" },
  { label: "State", value: "state", type: "group" },
];

const HomePage = () => {
  const [open, setOpen] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState<string[]>([]);
  const [tempSchema, setTempSchema] = useState("");

  const handleAddSchema = (): void => {
    if (!tempSchema) return;
    setSelectedSchemas([...selectedSchemas, tempSchema]);
    setTempSchema("");
  };

  const handleRemoveSchema = (value: string): void => {
    setSelectedSchemas(selectedSchemas.filter((item) => item !== value));
  };

  const availableOptions = schemaOptions.filter(
    (opt) => !selectedSchemas.includes(opt.value)
  );

  const handleSubmit = async (): Promise<void> => {
    const payload = {
      segment_name: segmentName,
      schema: selectedSchemas.map((value) => {
        const label =
          schemaOptions.find((opt) => opt.value === value)?.label || "";
        return { [value]: label };
      }),
    };
    console.log(payload, "payload");

    try {
      await fetch("/api/sendData", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      alert("Segment saved successfully!");
      setOpen(false);
      setSegmentName("");
      setSelectedSchemas([]);
      setTempSchema("");
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to save segment!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <Button
        variant="outlined"
        onClick={() => setOpen(true)}
        className="!text-lg !px-6 !py-3 border border-white text-white bg-teal-700 hover:bg-teal-800 rounded-md shadow-sm"
      >
        Save segment
      </Button>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: {
            width: "40%",
            borderRadius: "0px",
            backgroundColor: "#fff",
          },
        }}
      >
        <div className="bg-teal-700 text-white px-4 py-3 flex items-center space-x-2">
          <IconButton onClick={() => setOpen(false)} className="!text-white">
            <ArrowBack />
          </IconButton>
          <div className="font-medium">Saving Segment</div>
        </div>

        <div className="p-6 space-y-5">
          <div className="text-gray-700 font-medium">
            Enter the Name of the Segment
          </div>

          <TextField
            fullWidth
            placeholder="Name of the segment"
            variant="outlined"
            size="small"
            value={segmentName}
            onChange={(e) => setSegmentName(e.target.value)}
          />

          <div className="text-gray-600 text-sm">
            To save your segment, you need to add the schemas to build the query
          </div>

          <div className="flex space-x-6 text-sm text-gray-600">
            <span className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
              <span>- User Traits</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 rounded-full bg-pink-500"></span>
              <span>- Group Traits</span>
            </span>
          </div>

          {selectedSchemas.map((schema, index) => {
            const option = schemaOptions.find((opt) => opt.value === schema);
            const colorDot =
              option?.type === "user" ? "bg-green-500" : "bg-pink-500";

            return (
              <div className="flex">
                <div className="flex items-center w-full space-x-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${colorDot}`} />
                  <TextField
                    select
                    value={schema}
                    onChange={(e) => {
                      const newSchemas = [...selectedSchemas];
                      newSchemas[index] = e.target.value;
                      setSelectedSchemas(newSchemas);
                    }}
                    fullWidth
                    size="small"
                  >
                    {schemaOptions
                      .filter(
                        (opt) =>
                          !selectedSchemas.includes(opt.value) ||
                          opt.value === schema
                      )
                      .map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                  </TextField>
                </div>
                <IconButton
                  onClick={() => handleRemoveSchema(schema)}
                  color="error"
                  aria-label="remove schema"
                >
                  <Remove />
                </IconButton>
              </div>
            );
          })}

          <div className="flex items-center space-x-2">
            <TextField
              select
              fullWidth
              size="small"
              label="Add schema to segment"
              value={tempSchema}
              onChange={(e) => setTempSchema(e.target.value)}
            >
              {availableOptions.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          </div>

          <Button
            variant="text"
            onClick={handleAddSchema}
            className="!text-teal-600 !font-medium normal-case"
            startIcon={<Add />}
          >
            Add new schema
          </Button>

          {/* Footer buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t mt-6">
            <Button
              variant="contained"
              color="success"
              onClick={handleSubmit}
              className="!bg-teal-600 !px-6"
            >
              Save the Segment
            </Button>

            <Button
              variant="outlined"
              color="error"
              onClick={() => setOpen(false)}
              className="!px-6"
            >
              Cancel
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
};
export default HomePage;
