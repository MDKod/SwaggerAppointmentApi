const fs = require("fs");
const crypto = require("crypto");
const write = require("../utils/write");

//Randevu verilerini json dosyasından almak istiyorum.
let appointments = JSON.parse(
  fs.readFileSync(`${__dirname}/../data/db.json`, "utf-8")
);

exports.getAllAppointments = (req, res) => {
  res.json({
    message: "Randevular listelendi.",
    results: appointments.length,
    data: appointments,
  });
};

exports.getAppointmentsByDoctor = (req, res) => {
  const { doctor } = req.params;

  const filtered = appointments.filter((i) => i.doctor === doctor);
  res.json({
    message: "Dr.a ait randevular listelendi.",
    results: filtered.length,
    data: filtered,
  });
};

exports.getAppointmentDetail = (req, res) => {
  const { id } = req.params;
  const appointment = appointments.find((i) => i.id === id);
  res.json({ message: "Randevu detayı getirildi.", data: appointment });
};

exports.createAppointment = (req, res) => {
  const id = crypto.randomUUID();
  const createdAt = new Date().getTime();
  const updatedAt = new Date().getTime();

  const newAppointment = { ...req.body, id, createdAt, updatedAt };
  appointments.push(newAppointment);

  write(appointments);

  res
    .status(201)
    .json({ message: "Randevu oluşturuldu.", data: newAppointment });
};

exports.updateAppointment = (req, res) => {
  const { id } = req.params;

  const index = appointments.findIndex((i) => i.id === id);

  const updated = {
    ...appointments[index],
    ...req.body,
    updatedAt: new Date().getTime(),
  };
  appointments[index] = updated;

  write(appointments);

  res.json({ message: "Randevu güncellendi.", data: updated });
};

exports.deleteAppointment = (req, res) => {
  const { id } = req.params;

  appointments = appointments.filter((i) => i.id !== id);
  res.status(204).json({ message: "Randevu silindi." });
};
