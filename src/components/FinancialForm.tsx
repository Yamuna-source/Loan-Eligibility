import React, { useState } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import type { FinancialInfo } from '../types/FinancialInfo';
import axios from 'axios';

const initialValues: FinancialInfo = {
  income: 0,
  expenses: {
    rent: 0,
    groceries: 0,
    utilities: 0,
  },
  dependents: [],
  creditScore: 300,
};

const FinancialForm: React.FC = () => {
  const [message, setMessage] = useState('');

  const handleSubmit = async (values: FinancialInfo, { resetForm }: any) => {
    try {
      await axios.post('http://localhost:3001/financialInfo', values);
      setMessage('Data submitted successfully!');
      resetForm();
    } catch (error) {
      setMessage('Error submitting data.');
    }
  };

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      {({ values }) => (
        <Form>
          <h2>Income</h2>
          <Field type="number" name="income" />

          <h2>Expenses</h2>
          <label>Rent</label>
          <Field type="number" name="expenses.rent" />
          <label>Groceries</label>
          <Field type="number" name="expenses.groceries" />
          <label>Utilities</label>
          <Field type="number" name="expenses.utilities" />

          <h2>Dependents</h2>
          <FieldArray name="dependents">
            {({ push, remove }) => (
              <div>
                {values.dependents.map((_, index) => (
                  <div key={index}>
                    <Field name={`dependents.${index}.name`} placeholder="Name" />
                    <Field
                      name={`dependents.${index}.age`}
                      type="number"
                      placeholder="Age"
                    />
                    <button type="button" onClick={() => remove(index)}>
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => push({ name: '', age: 0 })}
                >
                  Add Dependent
                </button>
              </div>
            )}
          </FieldArray>

          <h2>Credit Score</h2>
          <Field type="number" name="creditScore" min={300} max={850} />

          <button type="submit">Submit</button>
          {message && <p>{message}</p>}
        </Form>
      )}
    </Formik>
  );
};

export default FinancialForm;