import express from "express";
import {
  getAllAppointments,
  getAppointmentsByDoctor,
  getAppointmentDetail,
  createAppointment,
  updateAppointment,
  deleteAppointment,
} from "../controllers/index.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Appointments
 *   description: Hastane randevu işlemleri
 */

/**
 * @swagger
 * /api/appointments:
 *   get:
 *     summary: Tüm randevuları getir
 *     tags: [Appointments]
 *     responses:
 *       200:
 *         description: Randevu listesi
 */
router.get("/api/appointments", getAllAppointments);

/**
 * @swagger
 * /api/appointments/doctor/{doktor_ismi}:
 *   get:
 *     summary: Doktora ait randevuları getir
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: doktor_ismi
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Doktorun randevuları
 */
router.get(
  "/api/appointments/doctor/:doktor_ismi",
  getAppointmentsByDoctor
);

/**
 * @swagger
 * /api/appointments/{id}:
 *   get:
 *     summary: ID ile randevu detayını getir
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Randevu detayı
 */
router.get("/api/appointments/:id", getAppointmentDetail);

/**
 * @swagger
 * /api/appointments:
 *   post:
 *     summary: Yeni randevu oluştur
 *     tags: [Appointments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - doctorName
 *               - patientName
 *               - date
 *               - time
 *             properties:
 *               doctorName:
 *                 type: string
 *               patientName:
 *                 type: string
 *               date:
 *                 type: string
 *               time:
 *                 type: string
 *     responses:
 *       201:
 *         description: Randevu oluşturuldu
 */
router.post("/api/appointments", createAppointment);

/**
 * @swagger
 * /api/appointments/{id}:
 *   patch:
 *     summary: Randevuyu güncelle
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Randevu güncellendi
 */
router.patch("/api/appointments/:id", updateAppointment);

/**
 * @swagger
 * /api/appointments/{id}:
 *   delete:
 *     summary: Randevuyu sil
 *     tags: [Appointments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Randevu silindi
 */
router.delete("/api/appointments/:id", deleteAppointment);

export default router;
