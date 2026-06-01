from flask import Flask, render_template

# Cria aplicação Flask
app = Flask(__name__)

# Página inicial
@app.route("/")
def inicio():
    return render_template("index.html")

# Página admin/login
@app.route("/admin")
def admin():
    return render_template("admin.html")

# Página mensagens
@app.route('/mensagens')
def mensagens():
    return render_template('mensagens.html')

# Executa servidor
if __name__ == "__main__":
    app.run(debug=True)
