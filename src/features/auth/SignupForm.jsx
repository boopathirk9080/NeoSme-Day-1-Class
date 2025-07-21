import React from 'react';
import { TextField, Button, Box } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { signupUser } from './authSlice';

// 📦 Yup schema for validation
const validationSchema = Yup.object({
  mail: Yup.string().email('Invalid email').required('Required'),
  username: Yup.string().min(3).required('Required'),
  password: Yup.string().min(6).required('Required'),
  age: Yup.number().min(1).required('Required'),
});

 function SignupForm() {
  const dispatch = useDispatch();
  const { loading, error, user } = useSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: {
      mail: '',
      username: '',
      password: '',
      age: '',
    },
    validationSchema,
    onSubmit: (values) => {
      dispatch(signupUser(values)); // 🔥 Send form data to Redux thunk
    },
  });

  return (
    <Box component="form" onSubmit={formik.handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        label="Email"
        name="mail"
        value={formik.values.mail}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.mail && Boolean(formik.errors.mail)}
        helperText={formik.touched.mail && formik.errors.mail}
      />

      <TextField
        label="Username"
        name="username"
        value={formik.values.username}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.username && Boolean(formik.errors.username)}
        helperText={formik.touched.username && formik.errors.username}
      />

      <TextField
        label="Password"
        type="password"
        name="password"
        value={formik.values.password}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.password && Boolean(formik.errors.password)}
        helperText={formik.touched.password && formik.errors.password}
      />

      <TextField
        label="Age"
        name="age"
        type="number"
        value={formik.values.age}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.age && Boolean(formik.errors.age)}
        helperText={formik.touched.age && formik.errors.age}
      />

      <Button type="submit" variant="contained" disabled={loading}>
        {loading ? 'Submitting...' : 'Signup'}
      </Button>

      {user && <p className="text-green-600">✅ Signup successful</p>}
      {error && <p className="text-red-600">❌ {error}</p>}
    </Box>
  );
}

export default SignupForm;