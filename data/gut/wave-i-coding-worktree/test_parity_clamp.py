from parity_clamp import clamp
import unittest

class T(unittest.TestCase):
    def test_mid(self):
        self.assertEqual(clamp(5, 0, 10), 5)
    def test_lo(self):
        self.assertEqual(clamp(-1, 0, 10), 0)
    def test_hi(self):
        self.assertEqual(clamp(99, 0, 10), 10)
    def test_bad(self):
        with self.assertRaises(ValueError):
            clamp(1, 5, 2)

if __name__ == "__main__":
    unittest.main()
