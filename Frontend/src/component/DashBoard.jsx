import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  TextField,
  List,
  ListItem,
  ListItemText,
  Divider,
  ListItemIcon,
  MenuItem,
  IconButton,
  Drawer,
  AppBar,
  Toolbar,
  CssBaseline,
} from "@mui/material";
import CategoryIcon from "@mui/icons-material/Category";
import HomeIcon from "@mui/icons-material/Home";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import MenuIcon from "@mui/icons-material/Menu";

// ✅ Chart
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export const DashBoard = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Category state
  const [categoryName, setCategoryName] = useState("");
  const [categories, setCategories] = useState([]);
  const [editCategoryId, setEditCategoryId] = useState(null);

  // Expense state
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("");
  const [expenses, setExpenses] = useState([]);
  const [status, setStatus] = useState("paid");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [notes, setNotes] = useState("");
  const [editExpenseId, setEditExpenseId] = useState(null);

  // Graph Data
  const [monthlyExpenses, setMonthlyExpenses] = useState([]);
  const [grandTotal, setGrandTotal] = useState(0);

  const navigate = useNavigate();
  const drawerWidth = 240;

  // ✅ Toggle drawer on mobile
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // ✅ Fetch categories
  const getCategories = async () => {
    try {
      const response = await axios.get("http://localhost:3000/category/get");
      setCategories(response.data.data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // ✅ Save category
  const saveCategory = async () => {
    try {
      if (!categoryName.trim()) {
        alert("Please enter a category name");
        return;
      }
      if (editCategoryId) {
        await axios.put(
          `http://localhost:3000/category/update/${editCategoryId}`,
          { name: categoryName }
        );
        alert("Category updated successfully!");
        setEditCategoryId(null);
      } else {
        await axios.post("http://localhost:3000/category/add", {
          name: categoryName,
        });
        alert("Category added successfully!");
      }
      setCategoryName("");
      getCategories();
    } catch (error) {
      console.error("Error saving category:", error);
      alert("Failed to save category.");
    }
  };

  // ✅ Delete category
  const deleteCategory = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/category/delete/${id}`);
      alert("Category deleted successfully!");
      getCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
      alert("Failed to delete category.");
    }
  };

  const startEditCategory = (cat) => {
    setCategoryName(cat.name);
    setEditCategoryId(cat._id);
  };

  const cancelEdit = () => {
    setCategoryName("");
    setEditCategoryId(null);
  };

  // ✅ Fetch expenses
  const getExpenses = async () => {
    try {
      const response = await axios.get("http://localhost:3000/expense/get");
      setExpenses(response.data.data || []);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  // ✅ Save / Update expense
  const saveExpense = async () => {
    try {
      const expenseData = {
        name: expenseName,
        amount: expenseAmount,
        date: expenseDate,
        categoryId: expenseCategory,
        status,
        paymentMethod,
        notes,
        userId: localStorage.getItem("Id"),
      };
      if (editExpenseId) {
        await axios.put(
          `http://localhost:3000/expense/update/${editExpenseId}`,
          expenseData
        );
        alert("Expense updated successfully!");
        setEditExpenseId(null);
      } else {
        await axios.post("http://localhost:3000/expense/add", expenseData);
        alert("Expense added successfully!");
      }
      cancelExpenseEdit();
      getExpenses();
    } catch (error) {
      console.error("Error saving expense:", error);
      alert("Failed to save expense.");
    }
  };

  // ✅ Delete expense
  const deleteExpense = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/expense/delete/${id}`);
      alert("Expense deleted successfully!");
      getExpenses();
    } catch (error) {
      console.error("Error deleting expense:", error);
      alert("Failed to delete expense.");
    }
  };

  const startEditExpense = (exp) => {
    setExpenseName(exp.name);
    setExpenseAmount(exp.amount);
    setExpenseDate(exp.date.substring(0, 10));
    setExpenseCategory(exp.categoryId?._id || "");
    setStatus(exp.status);
    setPaymentMethod(exp.paymentMethod);
    setNotes(exp.notes);
    setEditExpenseId(exp._id);
  };

  const cancelExpenseEdit = () => {
    setExpenseName("");
    setExpenseAmount("");
    setExpenseDate("");
    setExpenseCategory("");
    setStatus("paid");
    setPaymentMethod("cash");
    setNotes("");
    setEditExpenseId(null);
  };

  // ✅ Fetch monthly graph data
  const getMonthlyExpenses = async () => {
    try {
      const response = await axios.get("http://localhost:3000/expense/getByDate");
      setMonthlyExpenses(response.data.data || []);
      setGrandTotal(response.data.total || 0);
    } catch (error) {
      console.error("Error fetching monthly expenses:", error);
    }
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("Id");
    navigate("/login");
  };

  // ✅ Protect dashboard
  useEffect(() => {
    const token = localStorage.getItem("Id");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    if (activeSection === "category") getCategories();
    if (activeSection === "expense") {
      getCategories();
      getExpenses();
    }
    if (activeSection === "home") {
      getMonthlyExpenses();
    }
  }, [activeSection]);

  // ✅ Sidebar content
  const drawer = (
    <Box
      sx={{
        height: "100%",
        background: "#1976d2",
        color: "white",
      }}
    >
      <Typography variant="h5" p={2}>
        Admin Panel
      </Typography>
      <Divider sx={{ background: "rgba(255,255,255,0.4)" }} />
      <List>
        <ListItem
          button
          selected={activeSection === "home"}
          onClick={() => setActiveSection("home")}
        >
          <ListItemIcon sx={{ color: "white" }}>
            <HomeIcon />
          </ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>

        <ListItem
          button
          selected={activeSection === "category"}
          onClick={() => setActiveSection("category")}
        >
          <ListItemIcon sx={{ color: "white" }}>
            <CategoryIcon />
          </ListItemIcon>
          <ListItemText primary="Manage Categories" />
        </ListItem>

        <ListItem
          button
          selected={activeSection === "expense"}
          onClick={() => setActiveSection("expense")}
        >
          <ListItemIcon sx={{ color: "white" }}>
            <AttachMoneyIcon />
          </ListItemIcon>
          <ListItemText primary="Manage Expenses" />
        </ListItem>

        <Divider sx={{ background: "rgba(255,255,255,0.4)" }} />

        <ListItem button onClick={handleLogout}>
          <ListItemIcon sx={{ color: "white" }}>
            <ExitToAppIcon />
          </ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <CssBaseline />

      {/* ✅ AppBar for Mobile */}
      <AppBar
        position="fixed"
        sx={{
          display: { sm: "none" },
          bgcolor: "#1976d2",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap sx={{textAlign:"center"}}>
            Admin Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      {/* ✅ Sidebar */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>

        {/* Permanent Drawer (desktop) */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* ✅ Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: { xs: 7, sm: 0 }, // offset for mobile AppBar
          bgcolor: "#f5f5f5",
        }}
      >
        <Typography variant="h4" gutterBottom>
          Admin Dashboard
        </Typography>

        {/* Home Section with Graph */}
        {activeSection === "home" && (
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Monthly Expenses Overview
              </Typography>
              {monthlyExpenses.length === 0 ? (
                <Typography>No expense data available.</Typography>
              ) : (
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={monthlyExpenses}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="totalExpense"
                      stroke="#1976d2"
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
              <Typography variant="subtitle1" sx={{ mt: 2 }}>
                Grand Total: ₹{grandTotal}
              </Typography>
            </CardContent>
          </Card>
        )}

        {/* Category Section */}
        {activeSection === "category" && (
          <Box display="flex" flexDirection={{ xs: "column", md: "row" }} gap={3}>
            {/* Add / Update Category */}
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {editCategoryId ? "Update Category" : "Add Category"}
                </Typography>
                <Box display="flex" gap={2} flexDirection={{ xs: "column", sm: "row" }}>
                  <TextField
                    label="Category Name"
                    variant="outlined"
                    fullWidth
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={saveCategory}
                  >
                    {editCategoryId ? "Update" : "Add"}
                  </Button>
                  {editCategoryId && (
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>

            {/* Category List */}
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  All Categories
                </Typography>
                {categories.length === 0 ? (
                  <Typography>No categories found.</Typography>
                ) : (
                  <List>
                    {categories.map((cat) => (
                      <ListItem
                        key={cat._id}
                        divider
                        secondaryAction={
                          <Box display="flex" gap={1}>
                            <IconButton
                              color="primary"
                              size="small"
                              onClick={() => startEditCategory(cat)}
                            >
                              <EditIcon />
                            </IconButton>
                            <IconButton
                              color="error"
                              size="small"
                              onClick={() => deleteCategory(cat._id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        }
                      >
                        <ListItemIcon>
                          <CategoryIcon color="action" />
                        </ListItemIcon>
                        <ListItemText primary={cat.name} />
                      </ListItem>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Box>
        )}

        {/* Expense Section */}
        {activeSection === "expense" && (
          <Box display="flex" flexDirection={{ xs: "column", md: "row" }} gap={3}>
            {/* Add / Update Expense */}
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {editExpenseId ? "Update Expense" : "Add Expense"}
                </Typography>
                <Box display="flex" flexDirection="column" gap={2}>
                  <TextField
                    label="Expense Name"
                    variant="outlined"
                    fullWidth
                    value={expenseName}
                    onChange={(e) => setExpenseName(e.target.value)}
                    required
                  />
                  <TextField
                    label="Amount"
                    type="number"
                    variant="outlined"
                    fullWidth
                    value={expenseAmount}
                    onChange={(e) => setExpenseAmount(e.target.value)}
                    required
                  />
                  <TextField
                    label="Date"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    value={expenseDate}
                    onChange={(e) => setExpenseDate(e.target.value)}
                    required
                  />
                  <TextField
                    select
                    label="Category"
                    variant="outlined"
                    fullWidth
                    value={expenseCategory}
                    onChange={(e) => setExpenseCategory(e.target.value)}
                    required
                  >
                    {categories.map((cat) => (
                      <MenuItem key={cat._id} value={cat._id}>
                        {cat.name}
                      </MenuItem>
                    ))}
                  </TextField>

                  <TextField
                    select
                    label="Status"
                    variant="outlined"
                    fullWidth
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                  >
                    <MenuItem value="paid">Paid</MenuItem>
                    <MenuItem value="pending">Pending</MenuItem>
                    <MenuItem value="draft">Draft</MenuItem>
                  </TextField>

                  <TextField
                    select
                    label="Payment Method"
                    variant="outlined"
                    fullWidth
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    required
                  >
                    <MenuItem value="cash">Cash</MenuItem>
                    <MenuItem value="card">Card</MenuItem>
                    <MenuItem value="upi">UPI</MenuItem>
                    <MenuItem value="bank transfer">Bank Transfer</MenuItem>
                  </TextField>

                  <TextField
                    label="Notes"
                    variant="outlined"
                    fullWidth
                    multiline
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />

                  <Box display="flex" gap={2}>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={saveExpense}
                    >
                      {editExpenseId ? "Update Expense" : "Add Expense"}
                    </Button>
                    {editExpenseId && (
                      <Button
                        variant="outlined"
                        color="secondary"
                        onClick={cancelExpenseEdit}
                      >
                        Cancel
                      </Button>
                    )}
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Expense List */}
            <Card sx={{ flex: 1 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  All Expenses
                </Typography>
                {expenses.length === 0 ? (
                  <Typography>No expenses found.</Typography>
                ) : (
                  <List>
                    {expenses.map((exp) => (
                      <ListItem
                        key={exp._id}
                        divider
                        secondaryAction={
                          <Box display="flex" gap={1}>
                            <IconButton
                              color="primary"
                              size="small"
                              onClick={() => startEditExpense(exp)}
                            >
                              <EditIcon />
                            </IconButton>
                            <IconButton
                              color="error"
                              size="small"
                              onClick={() => deleteExpense(exp._id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        }
                      >
                        <ListItemIcon>
                          <AttachMoneyIcon color="action" />
                        </ListItemIcon>
                        <ListItemText
                          primary={`${exp.name} - ₹${exp.amount}`}
                          secondary={`${exp.date?.substring(0, 10)} | ${
                            exp.categoryId?.name || "N/A"
                          } | ${exp.status}`}
                        />
                      </ListItem>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </Box>
        )}
      </Box>
    </Box>
  );
};
