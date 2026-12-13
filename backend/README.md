## BJJ PIP Backend

To locally run the BJJ-PIP backend, please follow thse steps:

1. VENV setup

Make sure you are in the /backend directory, and run the following commands:

############
python -m venv venv
venv\Scripts\activate
############

2. Package Installation

############
pip install -r requirements.txt
pip install pytest
############

To update requirements file when new dependencies are added:
pip freeze > requirements.txt

############
To test pytest coverage:
pytest --cov
############