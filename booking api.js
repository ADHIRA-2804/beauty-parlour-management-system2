app.put("/update-booking/:id", (req, res) => {
  const id = req.params.id;
  const { name, service, date } = req.body;

  db.query(
    "UPDATE bookings SET name=?, service=?, date=? WHERE id=?",
    [name, service, date, id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.send("Error updating");
      }
      res.send("Updated Successfully ✅");
    }
  );
});