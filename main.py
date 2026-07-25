"""
Top-level entry so `python -m uvicorn main:app` works from repository root.
This prepends the backend folder to sys.path and imports the real FastAPI app.
"""
import os
import sys
import importlib.util

HERE = os.path.dirname(__file__)
BACKEND_DIR = os.path.join(HERE, 'acc_2_aicodereview', 'backend')
BACKEND_MAIN_PATH = os.path.join(BACKEND_DIR, 'main.py')

# Ensure backend dir is on sys.path so imports like `from routes import ...` work
if BACKEND_DIR not in sys.path:
	sys.path.insert(0, BACKEND_DIR)

# Load backend .env into environment so pydantic Settings reads correct values
env_path = os.path.join(BACKEND_DIR, '.env')
if os.path.exists(env_path):
	try:
		with open(env_path, 'r', encoding='utf-8') as f:
			for line in f:
				line = line.strip()
				if not line or line.startswith('#'):
					continue
				if '=' in line:
					k, v = line.split('=', 1)
					os.environ.setdefault(k.strip(), v.strip())
	except Exception:
		pass

spec = importlib.util.spec_from_file_location("backend_main", BACKEND_MAIN_PATH)
backend_main = importlib.util.module_from_spec(spec)
spec.loader.exec_module(backend_main)

# Expose the app object for uvicorn
app = getattr(backend_main, 'app')
