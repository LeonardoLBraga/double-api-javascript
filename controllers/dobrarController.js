export const dobrarNumero = (req, res, next) => {
  try {
    const numero = Number(req.params.numero);

    if (isNaN(numero)) {
      return res.status(400).json({ error: "O valor informado não é um número válido." });
    }

    const resultado = numero * 2;
    res.json({ numero, resultado });
  } catch (error) {
    next(error);
  }
};
