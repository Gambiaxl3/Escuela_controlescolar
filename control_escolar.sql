-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 08-02-2026 a las 22:20:25
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `control_escolar`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `alumnos`
--

CREATE TABLE `alumnos` (
  `id_alumno` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido_paterno` varchar(100) NOT NULL,
  `apellido_materno` varchar(100) DEFAULT NULL,
  `id_grupo` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `alumnos`
--

INSERT INTO `alumnos` (`id_alumno`, `nombre`, `apellido_paterno`, `apellido_materno`, `id_grupo`) VALUES
(1, 'Juan', 'Pérez', 'Hernández', 1),
(2, 'Ana', 'López', 'Martínez', 3),
(3, 'Carlos', 'Ramírez', 'Gómez', 4),
(5, 'Luis', 'Mendoza', 'Cruz', 10),
(6, 'Jonathan', 'Gamboa', 'Melendez', 4);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `carreras`
--

CREATE TABLE `carreras` (
  `id_carrera` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `siglas` varchar(10) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `carreras`
--

INSERT INTO `carreras` (`id_carrera`, `nombre`, `siglas`, `activo`) VALUES
(1, 'Licenciatura en Administración de Empresas', 'LAE', 1),
(2, 'Licenciatura en Administración de Empresas Turísticas', 'LAET', 1),
(3, 'Licenciatura en Relaciones Internacionales', 'LRI', 1),
(4, 'Licenciatura en Contaduría Pública y Finanzas', 'LCPF', 1),
(5, 'Licenciatura en Derecho', 'LIDER', 1),
(6, 'Licenciatura en Mercadotecnia y Publicidad', 'LMP', 1),
(7, 'Licenciatura en Gastronomía', 'LGAS', 1),
(8, 'Licenciatura en Periodismo y Ciencias de la Comunicación', 'LPCC', 1),
(9, 'Licenciatura en Diseño de Modas', 'LDM', 1),
(10, 'Licenciatura en Pedagogía', 'LIPED', 1),
(11, 'Licenciatura en Cultura Física y Educación del Deporte', 'LCFED', 1),
(12, 'Licenciatura en Idiomas', 'LIDIO', 1),
(13, 'Licenciatura en Psicología', 'LPSIC', 1),
(14, 'Licenciatura en Diseño de Interiores', 'LDI', 1),
(15, 'Licenciatura en Diseño Gráfico', 'LDG', 1),
(16, 'Licenciatura en Ingeniería en Logística y Transporte', 'ILT', 1),
(17, 'Licenciatura en Ingeniería Arquitecto', 'IAR', 1),
(18, 'Licenciatura en Informática Administrativa y Fiscal', 'LIAF', 1),
(19, 'Licenciatura en Ingeniería en Sistemas Computacionales', 'ISC', 1),
(20, 'Licenciatura en Ingeniería Mecánica Automotriz', 'IMA', 1);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `grupos`
--

CREATE TABLE `grupos` (
  `id_grupo` int(11) NOT NULL,
  `id_carrera` int(11) NOT NULL,
  `turno` enum('Matutino','Vespertino') NOT NULL,
  `grado` int(11) NOT NULL,
  `grupo` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `grupos`
--

INSERT INTO `grupos` (`id_grupo`, `id_carrera`, `turno`, `grado`, `grupo`) VALUES
(1, 19, 'Vespertino', 1, 'ISC101-V'),
(2, 19, 'Vespertino', 1, 'ISC102-V'),
(3, 19, 'Matutino', 2, 'ISC201-M'),
(4, 1, 'Matutino', 1, 'LAE101-M'),
(5, 1, 'Vespertino', 2, 'LAE201-V'),
(6, 3, 'Matutino', 1, 'LRI101-M'),
(7, 5, 'Vespertino', 1, 'LIDER101-V'),
(8, 7, 'Matutino', 1, 'LGAS101-M'),
(9, 13, 'Vespertino', 2, 'LPSIC201-V'),
(10, 20, 'Matutino', 1, 'IMA101-M'),
(11, 19, 'Matutino', 1, 'ISC-104'),
(12, 19, 'Vespertino', 1, 'ISC103-V'),
(13, 19, 'Vespertino', 1, 'ISC104-V');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `alumnos`
--
ALTER TABLE `alumnos`
  ADD PRIMARY KEY (`id_alumno`),
  ADD KEY `id_grupo` (`id_grupo`);

--
-- Indices de la tabla `carreras`
--
ALTER TABLE `carreras`
  ADD PRIMARY KEY (`id_carrera`);

--
-- Indices de la tabla `grupos`
--
ALTER TABLE `grupos`
  ADD PRIMARY KEY (`id_grupo`),
  ADD UNIQUE KEY `uq_grupo` (`grupo`),
  ADD KEY `id_carrera` (`id_carrera`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `alumnos`
--
ALTER TABLE `alumnos`
  MODIFY `id_alumno` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `carreras`
--
ALTER TABLE `carreras`
  MODIFY `id_carrera` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT de la tabla `grupos`
--
ALTER TABLE `grupos`
  MODIFY `id_grupo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `alumnos`
--
ALTER TABLE `alumnos`
  ADD CONSTRAINT `alumnos_ibfk_1` FOREIGN KEY (`id_grupo`) REFERENCES `grupos` (`id_grupo`);

--
-- Filtros para la tabla `grupos`
--
ALTER TABLE `grupos`
  ADD CONSTRAINT `grupos_ibfk_1` FOREIGN KEY (`id_carrera`) REFERENCES `carreras` (`id_carrera`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
