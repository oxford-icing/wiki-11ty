---
title: 'Continuous random walk model'
layout: 'layouts/default.html'
tags:
  - article
  - particleTransport
eleventyNavigation:
  key: 'Continuous random walk model'
  parent: 'Articles'
---

# Continuous random walk model

*Work in progress.*

$$\dfrac{\mathrm{d}}{\mathrm{d} t} \left( \dfrac{u^\prime_{\mathrm{f}i}}{\sigma_i} \right) = -\dfrac{1}{\tau_{\mathrm{L}i}} \dfrac{u^\prime_{\mathrm{f}i}}{\sigma_i} + \sqrt{\dfrac{2}{\tau_{\mathrm{L}i}}} \xi_i + \left( \dfrac{1}{1 + \mathrm{Stk}} \right) \dfrac{\partial}{\partial x_k} \left( \dfrac{\overline{u^{\prime}_{\mathrm{f}i} u^{\prime}_{\mathrm{f}k}}}{\sigma_i} \right)$$

## Isotropic continuous random walk

$$\dfrac{\mathrm{d}}{\mathrm{d} t} \left( \dfrac{u^\prime_{\mathrm{f}i}}{\sigma} \right) = -\dfrac{1}{\tau_{\mathrm{L}}} \dfrac{u^\prime_{\mathrm{f}i}}{\sigma} + \sqrt{\dfrac{2}{\tau_{\mathrm{L}}}} \xi_i + \left( \dfrac{1}{1 + \mathrm{Stk}} \right) \dfrac{\partial\sigma}{\partial x_k}$$

## Anisotropic continuous random walk

### Lenahan *et al.* (2026)

$$\dfrac{\mathrm{d}}{\mathrm{d} t} \left( \dfrac{u^\prime_{\mathrm{f}i}}{\sigma_i} \right) = -\dfrac{1}{\tau_{\mathrm{L}i}} \dfrac{u^\prime_{\mathrm{f}i}}{\sigma_i} + \sqrt{\dfrac{2}{\tau_{\mathrm{L}i}}} \xi_i + \left( \dfrac{1}{1 + \mathrm{Stk}} \right) \dfrac{\partial}{\partial x_k} \left( \dfrac{\overline{u^{\prime}_{\mathrm{f}i} u^{\prime}_{\mathrm{f}k}}}{\sigma_i} \right)$$

$$\tau_{\mathrm{L}i} = \dfrac{2}{C_0} \dfrac{\sigma_i^2}{\varepsilon_{ii}}$$

$$\varepsilon_{ij} = \varepsilon\left(e_{ij} + \dfrac23 \delta_{ij}\right)$$  
$$e_{ij} = \left[ 1 + \alpha \left( \dfrac{a_{ij} a_{ji}}{2} - \dfrac23 \right) \right] a_{ij} - \alpha \left( a_{ik} a_{kj} - \dfrac13 a_{ij} a_{ji} \delta_{ij} \right)$$  
$$a_{ij} = \dfrac{\overline{u^\prime_i u^\prime_j}}{k} - \dfrac23 \delta_{ij}$$  
$$\alpha = \dfrac34$$

## References

## AI statement

No AI was used in the creation of this article.
