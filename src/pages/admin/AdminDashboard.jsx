<Routes>
  <Route path="/student" element={<AdminDashboard admin={admin1} />} />
  
  <Route 
    path="/admin" 
    element={
      <AdminDashboard 
        admin={{
          id: "1",
          name: "Admin",
          email: "admin@gmail.com",
          role: "Super Admin"
        }} 
      />
    } 
  />
</Routes>
